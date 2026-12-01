import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { LocalStorageData } from "@/types";

type FakeUser = { id: string; email: string } | null;

const fakeDb = {
  currentUser: null as FakeUser,
  learningRows: new Map<string, LocalStorageData>(),
  leaderboardRows: new Map<string, Record<string, unknown>>(),
  pullCount: 0,
  pullDelayMs: 0,
};

function createFakeSupabaseClient() {
  return {
    auth: {
      getUser: vi.fn(async () => ({
        data: { user: fakeDb.currentUser },
        error: null,
      })),
    },
    from: vi.fn((table: string) => {
      if (table === "user_learning_data") {
        return {
          select: vi.fn(() => ({
            eq: vi.fn((_col: string, userId: string) => ({
              maybeSingle: vi.fn(async () => {
                fakeDb.pullCount += 1;
                if (fakeDb.pullDelayMs > 0) {
                  await new Promise((r) => setTimeout(r, fakeDb.pullDelayMs));
                }
                const row = fakeDb.learningRows.get(userId);
                return { data: row ? { data: row } : null, error: null };
              }),
            })),
          })),
          upsert: vi.fn(async (payload: { user_id: string; data: LocalStorageData }) => {
            fakeDb.learningRows.set(payload.user_id, structuredClone(payload.data));
            return { error: null };
          }),
        };
      }

      if (table === "leaderboard_entries") {
        return {
          upsert: vi.fn(async (payload: Record<string, unknown>) => {
            const uid = String(payload.user_id);
            const existing = fakeDb.leaderboardRows.get(uid) || {};
            fakeDb.leaderboardRows.set(uid, { ...existing, ...payload });
            return { error: null };
          }),
        };
      }

      throw new Error(`Unexpected table: ${table}`);
    }),
  };
}

vi.mock("@/lib/supabaseClient", () => ({
  isSupabaseConfigured: () => true,
  getSupabaseClient: () => createFakeSupabaseClient(),
}));

import { localRepository } from "@/services/localRepository";
import {
  cancelPendingCloudPush,
  createFreshLearningData,
  pushLearningDataToSupabase,
  scheduleCloudPush,
  syncWithSupabase,
} from "@/services/supabaseSync";

function createLocalStorageMock() {
  const store = new Map<string, string>();
  return {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
}

function makeAccountData(name: string, totalXp: number): LocalStorageData {
  const base = createFreshLearningData(name);
  base.profile.totalXp = totalXp;
  return base;
}

describe("Auth & Cloud Sync Full Flow", () => {
  beforeEach(() => {
    const storage = createLocalStorageMock();
    vi.stubGlobal("window", {});
    vi.stubGlobal("localStorage", storage);
    fakeDb.currentUser = null;
    fakeDb.learningRows.clear();
    fakeDb.leaderboardRows.clear();
    fakeDb.pullCount = 0;
    fakeDb.pullDelayMs = 0;
    cancelPendingCloudPush();
  });

  afterEach(() => {
    cancelPendingCloudPush();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("keeps Account A (3000 XP) intact when switching to Account B (50 XP), renaming B, and logging back into A", async () => {
    const userA = { id: "user-a", email: "duy@gmail.com" };
    const userB = { id: "user-b", email: "vu@gmail.com" };

    fakeDb.learningRows.set(userA.id, makeAccountData("duy", 3000));
    fakeDb.learningRows.set(userB.id, makeAccountData("vu", 50));

    // 1. Login as A
    fakeDb.currentUser = userA;
    const syncA = await localRepository.syncWithCloud();
    expect(syncA).toEqual({ ok: true, action: "pulled" });
    expect((await localRepository.getProfile()).name).toBe("duy");
    expect((await localRepository.getProfile()).totalXp).toBe(3000);

    // 2. Logout A (mirrors CloudSyncButton/AuthGate sign out)
    cancelPendingCloudPush();
    fakeDb.currentUser = null;
    localStorage.removeItem("hanyu_last_user_id");
    await localRepository.resetData(true);

    // 3. Login as B
    fakeDb.currentUser = userB;
    const syncB = await localRepository.syncWithCloud();
    expect(syncB).toEqual({ ok: true, action: "pulled" });
    expect((await localRepository.getProfile()).name).toBe("vu");
    expect((await localRepository.getProfile()).totalXp).toBe(50);

    // 4. Rename Account B via saveProfile ("Lưu thay đổi")
    await localRepository.saveProfile({ name: "Vu Pro" });
    // Flush microtasks for immediate push
    await Promise.resolve();
    await Promise.resolve();

    expect(fakeDb.learningRows.get(userB.id)?.profile.name).toBe("Vu Pro");
    expect(fakeDb.learningRows.get(userB.id)?.profile.totalXp).toBe(50);
    expect(fakeDb.learningRows.get(userA.id)?.profile.name).toBe("duy");
    expect(fakeDb.learningRows.get(userA.id)?.profile.totalXp).toBe(3000);

    // 5. Logout B and log back into A
    cancelPendingCloudPush();
    fakeDb.currentUser = null;
    localStorage.removeItem("hanyu_last_user_id");
    await localRepository.resetData(true);

    fakeDb.currentUser = userA;
    const syncABack = await localRepository.syncWithCloud();
    expect(syncABack).toEqual({ ok: true, action: "pulled" });
    expect((await localRepository.getProfile()).name).toBe("duy");
    expect((await localRepository.getProfile()).totalXp).toBe(3000);
  });

  it("never pushes previous user's local data into a brand-new account C even if localStorage was not cleared", async () => {
    const userA = { id: "user-a", email: "duy@gmail.com" };
    const userC = { id: "user-c", email: "newbie@gmail.com" };

    fakeDb.learningRows.set(userA.id, makeAccountData("duy", 3000));

    // Login as A so localStorage & hanyu_last_user_id belong to A
    fakeDb.currentUser = userA;
    await localRepository.syncWithCloud();
    expect((await localRepository.getProfile()).totalXp).toBe(3000);

    // Switch directly to brand-new C without resetting localStorage first
    fakeDb.currentUser = userC;
    const syncC = await localRepository.syncWithCloud();
    expect(syncC).toEqual({ ok: true, action: "pulled" });

    const profileC = await localRepository.getProfile();
    expect(profileC.name).toBe("newbie");
    expect(profileC.totalXp).toBe(0);
    expect(fakeDb.learningRows.get(userC.id)?.profile.totalXp).toBe(0);
    expect(fakeDb.learningRows.get(userA.id)?.profile.totalXp).toBe(3000);
  });

  it("deduplicates concurrent syncWithSupabase calls and blocks scheduleCloudPush while syncing", async () => {
    vi.useFakeTimers();
    const userA = { id: "user-a", email: "duy@gmail.com" };
    fakeDb.currentUser = userA;
    fakeDb.pullDelayMs = 50;
    fakeDb.learningRows.set(userA.id, makeAccountData("duy", 3000));

    const staleLocal = makeAccountData("stale", 50);

    const p1 = syncWithSupabase(staleLocal);
    const p2 = syncWithSupabase(staleLocal);

    // Attempt a debounced push while sync is in flight
    scheduleCloudPush(staleLocal);

    await vi.advanceTimersByTimeAsync(100);
    const [r1, r2] = await Promise.all([p1, p2]);

    expect(r1.ok).toBe(true);
    expect(r2.ok).toBe(true);
    expect(fakeDb.pullCount).toBe(1);

    // Advance past 400ms debounce window — stale push must NOT overwrite A's 3000 XP
    await vi.advanceTimersByTimeAsync(500);
    expect(fakeDb.learningRows.get(userA.id)?.profile.totalXp).toBe(3000);
    expect(fakeDb.learningRows.get(userA.id)?.profile.name).toBe("duy");
  });

  it("cancels queued 400ms cloud push on logout so old user data never leaks to next user", async () => {
    vi.useFakeTimers();
    const userA = { id: "user-a", email: "duy@gmail.com" };
    const userB = { id: "user-b", email: "vu@gmail.com" };
    fakeDb.learningRows.set(userB.id, makeAccountData("vu", 50));

    fakeDb.currentUser = userA;
    const dataA = makeAccountData("duy", 3000);
    await pushLearningDataToSupabase(dataA);

    // Queue a debounced push for A, then immediately logout & switch to B
    scheduleCloudPush(dataA);
    cancelPendingCloudPush();
    fakeDb.currentUser = userB;

    await vi.advanceTimersByTimeAsync(600);
    expect(fakeDb.learningRows.get(userB.id)?.profile.totalXp).toBe(50);
    expect(fakeDb.learningRows.get(userB.id)?.profile.name).toBe("vu");
  });
});
