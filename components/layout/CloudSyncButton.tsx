"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { CloudOff, LogIn, LogOut, UserCheck, X } from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import { localRepository } from "@/services/localRepository";
import { cancelPendingCloudPush } from "@/services/supabaseSync";
import { useUserStore } from "@/store/useUserStore";

function translateSupabaseError(raw: string): string {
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

export const CloudSyncButton: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const profile = useUserStore((s) => s.profile);
  const loadProfile = useUserStore((s) => s.loadProfile);
  const updateName = useUserStore((s) => s.updateName);
  const router = useRouter();
  const syncPromiseRef = useRef<Promise<{ ok: boolean; action?: "pulled" | "pushed" | "none"; error?: string }> | null>(null);

  const configured = isSupabaseConfigured();

  const runAutoSync = useCallback(async (emailForDefaultName?: string | null) => {
    if (syncPromiseRef.current) {
      return syncPromiseRef.current;
    }
    const task = (async () => {
      try {
        const res = await localRepository.syncWithCloud();
        await loadProfile();
        const currentName = useUserStore.getState().profile?.name;
        if (emailForDefaultName && (!currentName || currentName === "Học viên Hanyu")) {
          await updateName(emailForDefaultName.split("@")[0]);
        }
        if (res.ok && res.action === "pulled") {
          router.refresh();
        }
        return res;
      } finally {
        syncPromiseRef.current = null;
      }
    })();
    syncPromiseRef.current = task;
    return task;
  }, [loadProfile, updateName, router]);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    void supabase.auth.getUser().then(async ({ data }) => {
      const emailFound = data.user?.email ?? null;
      setUserEmail(emailFound);
      if (emailFound) {
        void runAutoSync(emailFound);
      } else if (typeof window !== "undefined" && localStorage.getItem("hanyu_last_user_id")) {
        // Previous signed-in session expired/signed out elsewhere: clear stale account local data
        cancelPendingCloudPush();
        localStorage.removeItem("hanyu_last_user_id");
        localStorage.removeItem("hanyu_game_shooter_best");
        localStorage.removeItem("hanyu_game_match_best");
        localStorage.removeItem("hanyu_game_listen_best");
        await localRepository.resetData(true);
        await loadProfile();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const emailFound = session?.user?.email ?? null;
      setUserEmail(emailFound);
      if (event === "SIGNED_IN" && emailFound) {
        void runAutoSync(emailFound);
      }
    });
    return () => subscription.unsubscribe();
  }, [runAutoSync, loadProfile]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setBusy(true);
    setMessage(null);
    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.session) {
          await runAutoSync(email);
          setOpen(false);
        } else {
          setMessage("Đăng ký thành công! Vui lòng kiểm tra email để xác nhận tài khoản rồi đăng nhập.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        await runAutoSync(email);
        setOpen(false);
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : "";
      setMessage(raw ? translateSupabaseError(raw) : "Đăng nhập hoặc đăng ký thất bại.");
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setBusy(true);
    cancelPendingCloudPush();
    await supabase.auth.signOut();
    if (typeof window !== "undefined") {
      localStorage.removeItem("hanyu_last_user_id");
      localStorage.removeItem("hanyu_game_shooter_best");
      localStorage.removeItem("hanyu_game_match_best");
      localStorage.removeItem("hanyu_game_listen_best");
    }
    await localRepository.resetData(true);
    await loadProfile();
    setUserEmail(null);
    setEmail("");
    setPassword("");
    setMessage(null);
    setBusy(false);
    router.refresh();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setMessage(null);
          setOpen(true);
        }}
        aria-label={userEmail ? `Tài khoản (${userEmail})` : "Đăng nhập / Đăng ký"}
        title={userEmail ? `Tài khoản: ${userEmail}` : "Đăng nhập / Đăng ký"}
        className={`h-9 px-2.5 rounded-xl border flex items-center justify-center gap-1.5 transition-all shrink-0 text-xs font-bold whitespace-nowrap ${
          userEmail
            ? "bg-celadon-100 border-celadon-200 text-celadon-700 hover:bg-celadon-200/70"
            : "bg-parchment-100 border-parchment-300 text-ink hover:bg-parchment-200"
        }`}
      >
        {!configured ? (
          <>
            <CloudOff size={15} className="shrink-0" />
            <span className="hidden xl:inline">Tài khoản</span>
          </>
        ) : userEmail ? (
          <>
            <UserCheck size={15} className="shrink-0 text-celadon" />
            <span className="hidden xl:inline max-w-[110px] truncate">
              {profile?.name && profile.name !== "Học viên Hanyu"
                ? profile.name
                : userEmail.split("@")[0]}
            </span>
          </>
        ) : (
          <>
            <LogIn size={15} className="shrink-0 text-celadon" />
            <span className="hidden xl:inline">Đăng nhập</span>
          </>
        )}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl border border-cream-300 shadow-2xl w-full max-w-md p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {userEmail ? (
                    <UserCheck className="text-celadon" size={20} />
                  ) : (
                    <LogIn className="text-celadon" size={20} />
                  )}
                  <h2 className="font-black text-lg text-ink">
                    {userEmail
                      ? "Tài khoản của bạn"
                      : isSignUp
                      ? "Đăng ký tài khoản"
                      : "Đăng nhập"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="w-8 h-8 rounded-xl bg-parchment-100 flex items-center justify-center text-ink-light hover:text-ink"
                >
                  <X size={16} />
                </button>
              </div>

              {!configured ? (
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-1.5">
                  <p className="font-bold">Tính năng tài khoản chưa được kích hoạt</p>
                  <p>Hiện tại tiến độ học của bạn vẫn đang được lưu an toàn trên trình duyệt này.</p>
                </div>
              ) : userEmail ? (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-celadon-50 border border-celadon-200 p-4 text-sm space-y-1">
                    <p className="text-xs text-celadon-700 font-bold uppercase">Đang đăng nhập</p>
                    <p className="font-bold text-ink">{userEmail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleSignOut}
                    disabled={busy}
                    className="w-full py-2.5 px-4 rounded-xl bg-parchment-200 hover:bg-parchment-300 text-ink font-bold text-sm flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    <LogOut size={15} />
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuth} className="space-y-3">
                  <p className="text-xs text-ink-light">
                    {isSignUp
                      ? "Tạo tài khoản để lưu giữ tiến độ học tập và lịch sử làm bài của bạn."
                      : "Đăng nhập để tiếp tục học và lưu giữ toàn bộ tiến độ của bạn."}
                  </p>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-parchment-300 text-sm focus:outline-none focus:border-celadon"
                  />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Mật khẩu (tối thiểu 6 ký tự)"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-parchment-300 text-sm focus:outline-none focus:border-celadon"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="w-full py-2.5 rounded-xl bg-celadon hover:bg-celadon-600 text-white font-bold text-sm disabled:opacity-50"
                  >
                    {busy ? "Đang xử lý..." : isSignUp ? "Đăng ký" : "Đăng nhập"}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsSignUp(!isSignUp);
                      setMessage(null);
                    }}
                    className="w-full text-xs text-celadon-700 font-semibold hover:underline"
                  >
                    {isSignUp ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký ngay"}
                  </button>
                </form>
              )}

              {message && (
                <p className="text-xs font-medium text-ink bg-parchment-100 rounded-xl p-3 border border-parchment-300">
                  {message}
                </p>
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
