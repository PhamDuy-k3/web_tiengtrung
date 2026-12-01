"use client";

import React, { useEffect, useRef, useState } from "react";
import { LogIn, Sparkles, UserPlus } from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import { localRepository } from "@/services/localRepository";
import { cancelPendingCloudPush, translateSupabaseError } from "@/services/supabaseSync";
import { useUserStore } from "@/store/useUserStore";
import { PandaMascot } from "@/components/mascot/PandaMascot";

interface AuthGateProps {
  children: React.ReactNode;
}

export const AuthGate: React.FC<AuthGateProps> = ({ children }) => {
  const configured = isSupabaseConfigured();
  const [checking, setChecking] = useState(configured);
  const [authenticated, setAuthenticated] = useState(!configured);
  const [activeUserId, setActiveUserId] = useState<string>("guest");
  const [syncVersion, setSyncVersion] = useState(0);
  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageType, setMessageType] = useState<"info" | "error">("info");
  const suppressAutoLoginRef = useRef(false);
  const initialResolvedRef = useRef(false);
  const activeUserIdRef = useRef<string>("guest");
  const loadProfile = useUserStore((s) => s.loadProfile);
  const updateName = useUserStore((s) => s.updateName);

  useEffect(() => {
    if (!configured) return;
    const supabase = getSupabaseClient();
    if (!supabase) {
      setChecking(false);
      setAuthenticated(true);
      return;
    }

    let mounted = true;

    const clearLocalSessionData = async () => {
      cancelPendingCloudPush();
      if (typeof window !== "undefined") {
        sessionStorage.removeItem("hanyu_session_synced_uid");
        localStorage.removeItem("hanyu_last_user_id");
        localStorage.removeItem("hanyu_game_shooter_best");
        localStorage.removeItem("hanyu_game_match_best");
        localStorage.removeItem("hanyu_game_listen_best");
      }
      await localRepository.resetData(true);
      await loadProfile();
    };

    const isInIframe = typeof window !== "undefined" && window.self !== window.top;

    const activateUserSession = async (
      userId: string,
      userEmail?: string | null,
      remountChildren = false,
      forceSync = false
    ) => {
      const alreadySyncedInTab =
        isInIframe ||
        (typeof window !== "undefined" &&
          sessionStorage.getItem("hanyu_session_synced_uid") === userId &&
          localStorage.getItem("hanyu_last_user_id") === userId);

      if (!isInIframe && (forceSync || !alreadySyncedInTab)) {
        await localRepository.syncWithCloud();
        if (typeof window !== "undefined") {
          sessionStorage.setItem("hanyu_session_synced_uid", userId);
        }
      }
      await loadProfile();
      const currentName = useUserStore.getState().profile?.name;
      if (!isInIframe && userEmail && (!currentName || currentName === "Học viên Hanyu")) {
        await updateName(userEmail.split("@")[0]);
      }
      if (!mounted) return;
      activeUserIdRef.current = userId;
      setActiveUserId(userId);
      if (remountChildren) {
        setSyncVersion((v) => v + 1);
      }
      setAuthenticated(true);
      setChecking(false);
    };

    void supabase.auth.getUser().then(async ({ data: userData, error }) => {
      if (!mounted) return;
      initialResolvedRef.current = true;
      if (!error && userData.user) {
        await activateUserSession(userData.user.id, userData.user.email, false);
      } else {
        if (error) {
          const { data: sData } = await supabase.auth.getSession();
          if (sData.session) {
            suppressAutoLoginRef.current = true;
            await supabase.auth.signOut().catch(() => {});
            suppressAutoLoginRef.current = false;
          }
        }
        if (typeof window !== "undefined" && localStorage.getItem("hanyu_last_user_id")) {
          await clearLocalSessionData();
        }
        if (!mounted) return;
        setActiveUserId("guest");
        setAuthenticated(false);
        setChecking(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      if (!mounted) return;
      if (event === "INITIAL_SESSION") return;
      if (suppressAutoLoginRef.current) return;

      if (session?.user) {
        if (event === "SIGNED_IN") {
          // Ignore duplicate SIGNED_IN events for the already-active user (e.g. from same-origin /bot iframe)
          if (activeUserIdRef.current === session.user.id) {
            setAuthenticated(true);
            setChecking(false);
            return;
          }
          const shouldRemount = initialResolvedRef.current;
          initialResolvedRef.current = true;
          void activateUserSession(session.user.id, session.user.email, shouldRemount, true);
        } else {
          activeUserIdRef.current = session.user.id;
          setActiveUserId(session.user.id);
          setAuthenticated(true);
          setChecking(false);
        }
      } else if (event === "SIGNED_OUT") {
        void (async () => {
          if (!isInIframe) {
            await clearLocalSessionData();
          }
          if (!mounted) return;
          const wasLoggedIn = activeUserIdRef.current !== "guest";
          activeUserIdRef.current = "guest";
          setActiveUserId("guest");
          if (wasLoggedIn) {
            setSyncVersion((v) => v + 1);
          }
          setAuthenticated(false);
          setChecking(false);
        })();
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, [configured, loadProfile, updateName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseClient();
    if (!supabase) return;

    setBusy(true);
    setMessage(null);
    try {
      if (isSignUp) {
        suppressAutoLoginRef.current = true;
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.session) {
          await supabase.auth.signOut();
        }
        suppressAutoLoginRef.current = false;
        setIsSignUp(false);
        setPassword("");
        setMessageType("info");
        setMessage(
          data.session
            ? "Đăng ký thành công! Vui lòng đăng nhập bằng tài khoản vừa tạo."
            : "Đăng ký thành công! Vui lòng xác nhận email (nếu có) rồi đăng nhập."
        );
      } else {
        suppressAutoLoginRef.current = true;
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user) {
          await localRepository.syncWithCloud();
          if (typeof window !== "undefined") {
            sessionStorage.setItem("hanyu_session_synced_uid", data.user.id);
          }
          await loadProfile();
          const currentName = useUserStore.getState().profile?.name;
          if (data.user.email && (!currentName || currentName === "Học viên Hanyu")) {
            await updateName(data.user.email.split("@")[0]);
          }
          setActiveUserId(data.user.id);
          activeUserIdRef.current = data.user.id;
          setSyncVersion((v) => v + 1);
          setAuthenticated(true);
          setPassword("");
        }
        suppressAutoLoginRef.current = false;
      }
    } catch (err) {
      suppressAutoLoginRef.current = false;
      const raw = err instanceof Error ? err.message : "";
      setMessageType("error");
      setMessage(raw ? translateSupabaseError(raw) : "Đăng nhập hoặc đăng ký thất bại.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div key={`${activeUserId}-${syncVersion}`} className="contents">
        {children}
      </div>

      {!checking && !authenticated && (
        <div
          className="fixed inset-0 z-[100] bg-ink/45 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Đăng nhập để tiếp tục"
        >
          <div className="w-full max-w-md bg-white rounded-3xl border border-parchment-300 shadow-2xl p-6 sm:p-8 space-y-6 my-auto">
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <PandaMascot action="wave" className="w-24 h-20" />
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-celadon-50 border border-celadon-200 text-celadon-700 text-[11px] font-black uppercase tracking-wider">
                <Sparkles size={12} />
                <span>汉语 Practice · HSK 1–6</span>
              </div>
              <h1 className="text-2xl font-black text-ink">
                {isSignUp ? "Tạo tài khoản học tập" : "Đăng nhập để bắt đầu học"}
              </h1>
              <p className="text-xs sm:text-sm text-ink-light">
                Lưu tiến độ HSK, sổ lỗi SRS và tranh tài trên Bảng xếp hạng cùng mọi người.
              </p>
            </div>

            <div className="flex rounded-2xl bg-parchment-100 p-1 border border-parchment-300 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(false);
                  setMessage(null);
                }}
                className={`flex-1 py-2.5 rounded-xl transition-all inline-flex items-center justify-center gap-1.5 ${
                  !isSignUp ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"
                }`}
              >
                <LogIn size={14} />
                <span>Đăng nhập</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsSignUp(true);
                  setMessage(null);
                }}
                className={`flex-1 py-2.5 rounded-xl transition-all inline-flex items-center justify-center gap-1.5 ${
                  isSignUp ? "bg-white text-ink shadow-sm" : "text-ink-muted hover:text-ink"
                }`}
              >
                <UserPlus size={14} />
                <span>Đăng ký</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label htmlFor="gate-email" className="text-xs font-bold text-ink-light block">
                  Email
                </label>
                <input
                  id="gate-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tenban@gmail.com"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-parchment-300 bg-parchment-50 text-sm text-ink focus:outline-none focus:border-celadon focus:bg-white transition-colors"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="gate-password" className="text-xs font-bold text-ink-light block">
                  Mật khẩu
                </label>
                <input
                  id="gate-password"
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Ít nhất 6 ký tự"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-parchment-300 bg-parchment-50 text-sm text-ink focus:outline-none focus:border-celadon focus:bg-white transition-colors"
                />
              </div>

              {message && (
                <div
                  className={`text-xs rounded-xl px-3.5 py-2.5 border ${
                    messageType === "error"
                      ? "text-rose-700 bg-rose-50 border-rose-200"
                      : "text-celadon-dark bg-celadon-50 border-celadon-200"
                  }`}
                >
                  {message}
                </div>
              )}

              <button
                type="submit"
                disabled={busy}
                className="w-full py-3 rounded-xl bg-celadon hover:bg-celadon-600 text-white font-black text-sm shadow-soft transition-colors disabled:opacity-50"
              >
                {busy ? "Đang xử lý..." : isSignUp ? "Đăng ký tài khoản" : "Đăng nhập"}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
