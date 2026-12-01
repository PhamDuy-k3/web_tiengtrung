import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import { migrateStorageData } from "@/lib/storageMigration";
import type { LocalStorageData } from "@/types";

const TABLE_NAME = "user_learning_data";
const LEADERBOARD_TABLE = "leaderboard_entries";
const LAST_USER_KEY = "hanyu_last_user_id";
let syncTimer: ReturnType<typeof setTimeout> | null = null;
let activeSyncPromise: Promise<CloudSyncResult> | null = null;
let isSyncing = false;

export function createFreshLearningData(name = "Học viên Hanyu"): LocalStorageData {
  const today = new Date().toISOString().split("T")[0];
  return {
    version: "2.4",
    profile: {
      name,
      streak: 1,
      lastActiveDate: today,
      unlockedLevels: ["basic"],
      completedLevelTests: [],
      badges: [
        {
          id: "badge-start",
          name: "Khởi đầu mới",
          description: "Gia nhập đại gia đình học tiếng Trung Hanyu",
          icon: "🌱",
          unlockedAt: new Date().toISOString(),
        },
      ],
      totalXp: 0,
    },
    attempts: [],
    mistakes: {},
    progress: {},
    srs: {},
    completedLessons: [],
    dailyMissionRewards: {},
    reportedQuestions: [],
  };
}

export interface LeaderboardEntry {
  user_id: string;
  display_name: string;
  total_xp: number;
  streak: number;
  completed_exams: number;
  unlocked_levels_count: number;
  game_shooter_best: number;
  game_match_best: number;
  game_listen_best: number;
  game_total_score: number;
  updated_at: string;
}

function readLocalGameScores(): {
  shooterBest: number;
  matchBest: number;
  listenBest: number;
} {
  if (typeof window === "undefined") {
    return { shooterBest: 0, matchBest: 0, listenBest: 0 };
  }
  const shooterBest = Number(localStorage.getItem("hanyu_game_shooter_best") || 0) || 0;
  const matchBest = Number(localStorage.getItem("hanyu_game_match_best") || 0) || 0;
  const listenBest = Number(localStorage.getItem("hanyu_game_listen_best") || 0) || 0;
  return { shooterBest, matchBest, listenBest };
}

export interface CloudSyncResult {
  ok: boolean;
  action?: "pulled" | "pushed" | "none";
  data?: LocalStorageData | null;
  error?: string;
}

/**
 * Uploads the full LocalStorageData snapshot to Supabase for the currently signed-in user.
 */
export async function pushLearningDataToSupabase(
  data: LocalStorageData
): Promise<{ ok: boolean; error?: string }> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, error: "Supabase chưa được cấu hình." };

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { ok: false, error: authError?.message || "Người dùng chưa đăng nhập." };
  }

  const { error } = await supabase.from(TABLE_NAME).upsert(
    {
      user_id: user.id,
      data,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  if (error) {
    return { ok: false, error: error.message };
  }

  if (typeof window !== "undefined") {
    localStorage.setItem(LAST_USER_KEY, user.id);
  }

  // Best-effort update to public leaderboard_entries (non-blocking)
  const displayName =
    data.profile.name && data.profile.name !== "Học viên Hanyu"
      ? data.profile.name
      : user.email?.split("@")[0] || "Học viên";

  const { shooterBest, matchBest, listenBest } = readLocalGameScores();

  await supabase.from(LEADERBOARD_TABLE).upsert(
    {
      user_id: user.id,
      display_name: displayName,
      total_xp: data.profile.totalXp ?? 0,
      streak: data.profile.streak ?? 1,
      completed_exams: Object.keys(data.progress || {}).length,
      unlocked_levels_count: data.profile.unlockedLevels?.length ?? 1,
      game_shooter_best: shooterBest,
      game_match_best: matchBest,
      game_listen_best: listenBest,
      game_total_score: shooterBest + matchBest + listenBest,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );

  return { ok: true };
}

/**
 * Best-effort sync of mini-game high scores to public leaderboard_entries.
 */
export async function syncGameHighScoresToSupabase(scores: {
  shooterBest: number;
  matchBest: number;
  listenBest: number;
  displayName?: string;
}): Promise<void> {
  const supabase = getSupabaseClient();
  if (!supabase) return;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return;

  const payload: Record<string, unknown> = {
    user_id: user.id,
    game_shooter_best: scores.shooterBest,
    game_match_best: scores.matchBest,
    game_listen_best: scores.listenBest,
    game_total_score: scores.shooterBest + scores.matchBest + scores.listenBest,
    updated_at: new Date().toISOString(),
  };

  if (scores.displayName && scores.displayName !== "Học viên Hanyu") {
    payload.display_name = scores.displayName;
  }

  await supabase.from(LEADERBOARD_TABLE).upsert(payload, { onConflict: "user_id" });
}

/**
 * Fetches public leaderboard entries ordered by XP descending.
 */
export async function fetchLeaderboardEntries(limit = 50): Promise<{
  entries: LeaderboardEntry[];
  currentUserId: string | null;
  error?: string;
}> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return { entries: [], currentUserId: null };
  }

  const [{ data: userData }, { data: rows, error }] = await Promise.all([
    supabase.auth.getUser(),
    supabase
      .from(LEADERBOARD_TABLE)
      .select(
        "user_id, display_name, total_xp, streak, completed_exams, unlocked_levels_count, game_shooter_best, game_match_best, game_listen_best, game_total_score, updated_at"
      )
      .order("total_xp", { ascending: false })
      .limit(limit),
  ]);

  if (error) {
    return { entries: [], currentUserId: userData.user?.id ?? null, error: error.message };
  }

  const normalized = ((rows as Partial<LeaderboardEntry>[]) || []).map((row) => {
    const shooter = row.game_shooter_best ?? 0;
    const match = row.game_match_best ?? 0;
    const listen = row.game_listen_best ?? 0;
    return {
      user_id: row.user_id || "",
      display_name: row.display_name || "Học viên",
      total_xp: row.total_xp ?? 0,
      streak: row.streak ?? 1,
      completed_exams: row.completed_exams ?? 0,
      unlocked_levels_count: row.unlocked_levels_count ?? 1,
      game_shooter_best: shooter,
      game_match_best: match,
      game_listen_best: listen,
      game_total_score: Math.max(row.game_total_score ?? 0, shooter + match + listen),
      updated_at: row.updated_at || new Date().toISOString(),
    };
  });

  return {
    entries: normalized,
    currentUserId: userData.user?.id ?? null,
  };
}

/**
 * Downloads and migrates the user's learning snapshot from Supabase.
 */
export async function pullLearningDataFromSupabase(): Promise<CloudSyncResult> {
  const supabase = getSupabaseClient();
  if (!supabase) return { ok: false, data: null, error: "Supabase chưa được cấu hình." };

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !user) {
    return { ok: false, data: null, error: authError?.message || "Người dùng chưa đăng nhập." };
  }

  const { data: row, error } = await supabase
    .from(TABLE_NAME)
    .select("data")
    .eq("user_id", user.id)
    .maybeSingle();

  if (error) {
    return { ok: false, data: null, error: error.message };
  }
  if (!row?.data) {
    return { ok: true, data: null };
  }

  const migrated = migrateStorageData(row.data as unknown);
  return { ok: true, data: migrated };
}

/**
 * Reconciles local vs cloud data on sign-in or manual sync.
 * Prefers the dataset with more completed attempts / XP, or pulls cloud when local is fresh.
 */
export function cancelPendingCloudPush(): void {
  if (syncTimer) {
    clearTimeout(syncTimer);
    syncTimer = null;
  }
}

export async function syncWithSupabase(localData: LocalStorageData): Promise<CloudSyncResult> {
  if (activeSyncPromise) {
    return activeSyncPromise;
  }

  const run = async (): Promise<CloudSyncResult> => {
    isSyncing = true;
    cancelPendingCloudPush();
    try {
      const supabase = getSupabaseClient();
      if (!supabase) return { ok: false, data: null, error: "Supabase chưa được cấu hình." };

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();
      if (authError || !user) {
        return { ok: false, data: null, error: authError?.message || "Người dùng chưa đăng nhập." };
      }

      const lastUserId = typeof window !== "undefined" ? localStorage.getItem(LAST_USER_KEY) : null;
      const switchedAccount = Boolean(lastUserId && lastUserId !== user.id);

      if (switchedAccount && typeof window !== "undefined") {
        localStorage.removeItem("hanyu_game_shooter_best");
        localStorage.removeItem("hanyu_game_match_best");
        localStorage.removeItem("hanyu_game_listen_best");
      }

      const pulled = await pullLearningDataFromSupabase();
      if (!pulled.ok) {
        return pulled;
      }

      if (typeof window !== "undefined") {
        localStorage.setItem(LAST_USER_KEY, user.id);
      }

      const cloudData = pulled.data;

      // Switching to a different account on this browser: never push the previous user's local data
      if (switchedAccount) {
        if (cloudData) {
          return { ok: true, action: "pulled", data: cloudData };
        }
        const freshData = createFreshLearningData(user.email?.split("@")[0] || "Học viên Hanyu");
        await pushLearningDataToSupabase(freshData);
        return { ok: true, action: "pulled", data: freshData };
      }

      if (!cloudData) {
        const pushed = await pushLearningDataToSupabase(localData);
        return pushed.ok
          ? { ok: true, action: "pushed", data: localData }
          : { ok: false, error: pushed.error };
      }

      const localEmpty =
        localData.attempts.length === 0 &&
        Object.keys(localData.progress).length === 0 &&
        localData.profile.totalXp === 0;

      const cloudScore = cloudData.attempts.length * 1000 + cloudData.profile.totalXp;
      const localScore = localData.attempts.length * 1000 + localData.profile.totalXp;
      const localBelongsToDifferentNamedProfile =
        !lastUserId &&
        localData.profile.name !== "Học viên Hanyu" &&
        cloudData.profile.name !== "Học viên Hanyu" &&
        localData.profile.name !== cloudData.profile.name;

      if (localEmpty || localBelongsToDifferentNamedProfile || cloudScore >= localScore) {
        return { ok: true, action: "pulled", data: cloudData };
      }

      const pushed = await pushLearningDataToSupabase(localData);
      return pushed.ok
        ? { ok: true, action: "pushed", data: localData }
        : { ok: false, error: pushed.error };
    } finally {
      isSyncing = false;
      activeSyncPromise = null;
    }
  };

  activeSyncPromise = run();
  return activeSyncPromise;
}

/**
 * Schedules a debounced background upload whenever local storage changes.
 */
export function scheduleCloudPush(data: LocalStorageData): void {
  if (typeof window === "undefined" || !isSupabaseConfigured() || isSyncing) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    if (isSyncing) return;
    void pushLearningDataToSupabase(data);
  }, 400);
}

/**
 * Translates raw Supabase Auth error messages into user-friendly Vietnamese.
 */
export function translateSupabaseError(raw: string): string {
  const msg = raw.toLowerCase();
  if (msg.includes("invalid login credentials")) {
    return "Email hoặc mật khẩu không chính xác.";
  }
  if (msg.includes("email not confirmed")) {
    return "Email chưa được xác nhận. Vui lòng kiểm tra hộp thư để xác nhận tài khoản.";
  }
  if (msg.includes("user already registered") || msg.includes("already been registered")) {
    return "Email này đã được đăng ký. Vui lòng chuyển sang tab Đăng nhập.";
  }
  if (msg.includes("password should be at least")) {
    return "Mật khẩu phải có ít nhất 6 ký tự.";
  }
  if (msg.includes("invalid email") || msg.includes("unable to validate email")) {
    return "Địa chỉ email không hợp lệ.";
  }
  if (msg.includes("rate limit") || msg.includes("security purposes")) {
    return "Bạn thao tác quá nhanh. Vui lòng thử lại sau ít phút.";
  }
  if (msg.includes("failed to fetch") || msg.includes("network")) {
    return "Không thể kết nối tới Supabase. Vui lòng kiểm tra kết nối mạng.";
  }
  if (msg.includes("permission denied")) {
    return "Hệ thống lưu trữ chưa sẵn sàng. Vui lòng thử lại sau.";
  }
  if (msg.includes("signup") && msg.includes("disabled")) {
    return "Tính năng đăng ký tài khoản đang bị tắt trên Supabase.";
  }
  return "Có lỗi xảy ra khi đăng nhập/đăng ký. Vui lòng kiểm tra lại thông tin và thử lại.";
}
