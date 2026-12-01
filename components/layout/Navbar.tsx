"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Flame, Zap, User, BookOpen, ShieldCheck, BarChart2, Menu, X, Compass, Mic, Heart, History, Gamepad2, Trophy } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { CloudSyncButton } from "./CloudSyncButton";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { profile, isHydrated, loadProfile } = useUserStore();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!isHydrated) loadProfile();
  }, [isHydrated, loadProfile]);

  // Close mobile menu on route change
  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const navLinks = [
    { href: "/",         label: "Học tập",   icon: BookOpen   },
    { href: "/roadmap",  label: "Lộ trình",  icon: Compass    },
    { href: "/voice",    label: "Luyện nói", icon: Mic        },
    { href: "/mistakes", label: "Sổ lỗi",   icon: ShieldCheck },
    { href: "/stats",    label: "Thống kê",  icon: BarChart2  },
    { href: "/sources",  label: "Tài liệu",  icon: null       },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 [transform:translate3d(0,0,0)] [backface-visibility:hidden] will-change-transform">
        {/* Top bar: parchment nền rõ ràng, cạnh dưới ornament line */}
        <div className="bg-parchment-50 border-b border-parchment-300 shadow-soft">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">

            {/* ── LOGO ── */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group shrink-0">
              {/* Logo mark: vuông tròn góc, nền celadon, chữ Hán trắng */}
              <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-celadon to-celadon-600 flex items-center justify-center shadow-soft group-hover:shadow-glow-green transition-all duration-200 group-hover:scale-105 shrink-0">
                <span className="font-chinese text-white text-xl font-black leading-none">汉</span>
                {/* Small dot accent */}
                <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-gilt border-2 border-parchment-50"></span>
              </div>
              <div className="leading-tight whitespace-nowrap">
                <div className="text-lg font-black tracking-tight text-ink flex items-baseline gap-1.5">
                  <span>汉语</span>
                  <span className="text-ink text-sm font-bold opacity-40 tracking-wide">PRACTICE</span>
                </div>
                <div className="text-[11px] text-ink-light font-semibold tracking-wider uppercase hidden sm:block lg:hidden xl:block">
                  Luyện tiếng Trung chuẩn HSK
                </div>
              </div>
            </Link>

            {/* ── DESKTOP NAV ── */}
            <nav className="hidden lg:flex items-center gap-1 min-w-0">
              {navLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative px-2.5 xl:px-3.5 py-2 rounded-xl text-[13px] xl:text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                      isActive
                        ? "text-celadon bg-celadon-100"
                        : "text-ink-light hover:text-ink hover:bg-parchment-200/80"
                    }`}
                  >
                    {item.label}
                    {/* Active underline */}
                    {isActive && (
                      <span className="absolute bottom-0.5 left-2.5 xl:left-3.5 right-2.5 xl:right-3.5 h-0.5 rounded-full bg-celadon" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* ── RIGHT SLOT: stats + avatar + mobile/tablet menu ── */}
            <div className="flex items-center gap-2 shrink-0">
              {/* Streak pill */}
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gilt-light border border-gilt-soft text-gilt-deep font-bold text-sm whitespace-nowrap shrink-0">
                <Flame size={16} className="fill-gilt text-gilt shrink-0" />
                <span>{isHydrated ? profile?.streak || 1 : 1}</span>
              </div>

              {/* XP pill – hidden on small */}
              <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-celadon-50 border border-celadon-200 text-celadon-600 font-bold text-sm whitespace-nowrap shrink-0">
                <Zap size={15} className="fill-celadon-300 text-celadon shrink-0" />
                <span>{isHydrated ? profile?.totalXp || 0 : 0} XP</span>
              </div>

              {/* Cloud Sync */}
              <CloudSyncButton />

              {/* History / Review past attempts */}
              <Link
                href="/history"
                aria-label="Lịch sử làm bài"
                title="Xem lại bài đã làm"
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shrink-0 ${
                  pathname === "/history"
                    ? "bg-celadon-100 border-celadon-200 text-celadon"
                    : "bg-parchment-100 border-parchment-300 text-ink-light hover:text-ink hover:bg-parchment-200"
                }`}
              >
                <History size={16} />
              </Link>

              {/* Support / Affiliate link */}
              <Link
                href="/support"
                aria-label="Ủng hộ dự án"
                title="Ủng hộ & Giáo trình gợi ý"
                className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shrink-0 ${
                  pathname === "/support"
                    ? "bg-vermillion-light border-vermillion-soft text-vermillion-deep"
                    : "bg-parchment-100 border-parchment-300 text-vermillion hover:bg-vermillion-light/60"
                }`}
              >
                <Heart size={16} className={pathname === "/support" ? "fill-vermillion" : ""} />
              </Link>

              {/* Avatar */}
              <Link
                href="/profile"
                aria-label="Hồ sơ người học"
                className="w-9 h-9 rounded-xl bg-gradient-to-br from-celadon to-celadon-600 flex items-center justify-center text-white shadow-soft hover:shadow-glow-green transition-all shrink-0"
              >
                <User size={17} />
              </Link>

              {/* Mobile & Tablet menu toggle */}
              <button
                type="button"
                className="lg:hidden w-9 h-9 rounded-xl bg-parchment-200 flex items-center justify-center text-ink-light hover:bg-parchment-300 transition-colors shrink-0"
                onClick={() => setMobileOpen((v) => !v)}
                aria-label="Mở menu"
              >
                {mobileOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── MOBILE & TABLET DROPDOWN MENU ── */}
        {mobileOpen && (
          <>
            {/* Backdrop – click to close */}
            <div
              className="lg:hidden fixed inset-0 top-16 bg-ink/20 backdrop-blur-[2px] z-40"
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
            />
            {/* Panel */}
            <div className="lg:hidden absolute inset-x-0 top-16 bg-parchment-50 border-b border-parchment-300 shadow-lifted z-50 animate-fade-up">
              <nav className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-1">
                {navLinks.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                        isActive
                          ? "bg-celadon-100 text-celadon"
                          : "text-ink-light hover:bg-parchment-200 hover:text-ink"
                      }`}
                    >
                      {Icon && <Icon size={18} />}
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="ml-auto w-1.5 h-1.5 rounded-full bg-celadon" />
                      )}
                    </Link>
                  );
                })}
                <Link
                  href="/games"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    pathname === "/games"
                      ? "bg-celadon-100 text-celadon"
                      : "text-ink-light hover:bg-parchment-200 hover:text-ink"
                  }`}
                >
                  <Gamepad2 size={18} />
                  <span>Mini Game Hán Tự</span>
                </Link>
                <Link
                  href="/leaderboard"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    pathname === "/leaderboard"
                      ? "bg-celadon-100 text-celadon"
                      : "text-ink-light hover:bg-parchment-200 hover:text-ink"
                  }`}
                >
                  <Trophy size={18} />
                  <span>Bảng xếp hạng</span>
                </Link>
                <Link
                  href="/history"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    pathname === "/history"
                      ? "bg-celadon-100 text-celadon"
                      : "text-ink-light hover:bg-parchment-200 hover:text-ink"
                  }`}
                >
                  <History size={18} />
                  <span>Xem lại bài đã làm</span>
                </Link>
                <Link
                  href="/support"
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    pathname === "/support"
                      ? "bg-vermillion-light text-vermillion-deep"
                      : "text-ink-light hover:bg-parchment-200 hover:text-ink"
                  }`}
                >
                  <Heart size={18} className="text-vermillion" />
                  <span>Ủng hộ & Giáo trình</span>
                </Link>
              </nav>
            </div>
          </>
        )}
      </header>
      <div className="h-[65px] shrink-0" aria-hidden="true" />
    </>
  );
};
