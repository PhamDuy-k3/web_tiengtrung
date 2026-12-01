import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import { migrateStorageData } from "@/lib/storageMigration";
import type { LocalStorageData } from "@/types";

const TABLE_NAME = "user_learning_data";
let syncTimer: ReturnType<typeof setTimeout> | null = null;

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
  return { ok: true };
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
export async function syncWithSupabase(localData: LocalStorageData): Promise<CloudSyncResult> {
  const pulled = await pullLearningDataFromSupabase();
  if (!pulled.ok) {
    return pulled;
  }

  const cloudData = pulled.data;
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

  if (localEmpty || cloudScore >= localScore) {
    return { ok: true, action: "pulled", data: cloudData };
  }

  const pushed = await pushLearningDataToSupabase(localData);
  return pushed.ok
    ? { ok: true, action: "pushed", data: localData }
    : { ok: false, error: pushed.error };
}

/**
 * Schedules a debounced background upload whenever local storage changes.
 */
export function scheduleCloudPush(data: LocalStorageData): void {
  if (typeof window === "undefined" || !isSupabaseConfigured()) return;
  if (syncTimer) clearTimeout(syncTimer);
  syncTimer = setTimeout(() => {
    void pushLearningDataToSupabase(data);
  }, 400);
}
