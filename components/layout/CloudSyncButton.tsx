"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { Cloud, CloudOff, LogOut, RefreshCw, X } from "lucide-react";
import { getSupabaseClient, isSupabaseConfigured } from "@/lib/supabaseClient";
import { localRepository } from "@/services/localRepository";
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
    return "Chưa cấp quyền truy cập bảng dữ liệu. Hãy chạy lại file supabase/schema.sql trong SQL Editor.";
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
  const loadProfile = useUserStore((s) => s.loadProfile);
  const router = useRouter();
  const syncInFlightRef = useRef(false);

  const configured = isSupabaseConfigured();

  const runAutoSync = useCallback(async () => {
    if (syncInFlightRef.current) return null;
    syncInFlightRef.current = true;
    try {
      const res = await localRepository.syncWithCloud();
      await loadProfile();
      if (res.ok && res.action === "pulled") {
        router.refresh();
      }
      return res;
    } finally {
      syncInFlightRef.current = false;
    }
  }, [loadProfile, router]);

  useEffect(() => {
    const supabase = getSupabaseClient();
    if (!supabase) return;

    void supabase.auth.getUser().then(({ data }) => {
      const emailFound = data.user?.email ?? null;
      setUserEmail(emailFound);
      if (emailFound) {
        void runAutoSync();
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      const emailFound = session?.user?.email ?? null;
      setUserEmail(emailFound);
      if (event === "SIGNED_IN" && emailFound) {
        void runAutoSync();
      }
    });
    return () => subscription.unsubscribe();
  }, [runAutoSync]);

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
          const syncRes = await runAutoSync();
          setMessage(
            syncRes?.ok
              ? "Đăng ký thành công & đã tự động đồng bộ lên Cloud!"
              : syncRes?.error
              ? translateSupabaseError(syncRes.error)
              : "Đăng ký thành công!"
          );
        } else {
          setMessage("Đăng ký thành công! Kiểm tra email để xác nhận rồi bấm Đăng nhập.");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        const syncRes = await runAutoSync();
        setMessage(
          syncRes?.ok
            ? syncRes.action === "pulled"
              ? "Đã đăng nhập & khôi phục dữ liệu từ Cloud!"
              : "Đã đăng nhập & tự động đồng bộ lên Cloud!"
            : syncRes?.error
            ? translateSupabaseError(syncRes.error)
            : "Đã đăng nhập."
        );
      }
    } catch (err) {
      const raw = err instanceof Error ? err.message : "";
      setMessage(raw ? translateSupabaseError(raw) : "Đăng nhập hoặc đăng ký thất bại.");
    } finally {
      setBusy(false);
    }
  };

  const handleManualSync = async () => {
    setBusy(true);
    setMessage(null);
    try {
      const res = await localRepository.syncWithCloud();
      await loadProfile();
      setMessage(
        res.ok
          ? res.action === "pulled"
            ? "Đã tải tiến độ mới nhất từ Supabase!"
            : "Đã đồng bộ tiến độ lên Supabase!"
          : res.error
          ? translateSupabaseError(res.error)
          : "Đồng bộ thất bại."
      );
    } finally {
      setBusy(false);
    }
  };

  const handleSignOut = async () => {
    const supabase = getSupabaseClient();
    if (!supabase) return;
    setBusy(true);
    await supabase.auth.signOut();
    setUserEmail(null);
    setMessage("Đã đăng xuất khỏi Cloud.");
    setBusy(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Đồng bộ Cloud Supabase"
        title={userEmail ? `Đã kết nối Cloud (${userEmail})` : "Đồng bộ Cloud (Supabase)"}
        className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shrink-0 ${
          userEmail
            ? "bg-celadon-100 border-celadon-200 text-celadon"
            : "bg-parchment-100 border-parchment-300 text-ink-light hover:text-ink hover:bg-parchment-200"
        }`}
      >
        {configured ? <Cloud size={16} /> : <CloudOff size={16} />}
      </button>

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl border border-cream-300 shadow-2xl w-full max-w-md p-6 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cloud className="text-celadon" size={20} />
                  <h2 className="font-black text-lg text-ink">Đồng bộ Cloud (Supabase)</h2>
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
                <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs text-amber-900 space-y-2">
                  <p className="font-bold">Chưa cấu hình biến môi trường Supabase</p>
                  <p>
                    Thêm <code>NEXT_PUBLIC_SUPABASE_URL</code> và{" "}
                    <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> vào <code>.env.local</code>, rồi chạy
                    file <code>supabase/schema.sql</code> trong Supabase SQL Editor.
                  </p>
                </div>
              ) : userEmail ? (
                <div className="space-y-4">
                  <div className="rounded-2xl bg-celadon-50 border border-celadon-200 p-4 text-sm">
                    <p className="text-xs text-celadon-700 font-bold uppercase">Đang đồng bộ tài khoản</p>
                    <p className="font-bold text-ink mt-1">{userEmail}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={handleManualSync}
                      disabled={busy}
                      className="flex-1 py-2.5 px-4 rounded-xl bg-celadon text-white font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      <RefreshCw size={15} className={busy ? "animate-spin" : ""} />
                      Đồng bộ ngay
                    </button>
                    <button
                      type="button"
                      onClick={handleSignOut}
                      disabled={busy}
                      className="py-2.5 px-4 rounded-xl bg-parchment-200 text-ink font-bold text-sm flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <LogOut size={15} />
                      Thoát
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAuth} className="space-y-3">
                  <p className="text-xs text-ink-light">
                    Đăng nhập để tự động lưu tiến độ học, SRS và lịch sử làm bài lên Supabase Cloud.
                  </p>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email của bạn"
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
                    {busy ? "Đang xử lý..." : isSignUp ? "Tạo tài khoản Cloud" : "Đăng nhập & Đồng bộ"}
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
