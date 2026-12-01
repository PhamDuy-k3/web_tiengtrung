"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Crown,
  Flame,
  Gamepad2,
  Medal,
  RefreshCw,
  Trophy,
  Zap,
} from "lucide-react";
import { fetchLeaderboardEntries, type LeaderboardEntry } from "@/services/supabaseSync";
import { PandaMascot } from "@/components/mascot/PandaMascot";
import { useUserStore } from "@/store/useUserStore";
import { repository } from "@/services";

type BoardType = "learning" | "game";
type LearningSortBy = "xp" | "streak" | "exams";
type GameSortBy = "total" | "shooter" | "match" | "listen";

function getLevelTag(unlockedCount: number): string {
  if (unlockedCount >= 3) return "HSK 5–6";
  if (unlockedCount === 2) return "HSK 3–4";
  return "HSK 1–2";
}

export default function LeaderboardPage() {
  const { profile, loadProfile } = useUserStore();
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [boardType, setBoardType] = useState<BoardType>("learning");
  const [learningSortBy, setLearningSortBy] = useState<LearningSortBy>("xp");
  const [gameSortBy, setGameSortBy] = useState<GameSortBy>("total");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [localExamsCount, setLocalExamsCount] = useState(0);
  const [localGameScores, setLocalGameScores] = useState({
    shooterBest: 0,
    matchBest: 0,
    listenBest: 0,
  });

  const loadLeaderboard = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      if (typeof window !== "undefined") {
        setLocalGameScores({
          shooterBest: Number(localStorage.getItem("hanyu_game_shooter_best") || 0) || 0,
          matchBest: Number(localStorage.getItem("hanyu_game_match_best") || 0) || 0,
          listenBest: Number(localStorage.getItem("hanyu_game_listen_best") || 0) || 0,
        });
      }

      const [res, progress] = await Promise.all([
        fetchLeaderboardEntries(50),
        repository.getProgress(),
      ]);
      setLocalExamsCount(Object.keys(progress).length);
      if (res.error) {
        setErrorMsg(res.error);
      }
      setEntries(res.entries);
      setCurrentUserId(res.currentUserId);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadProfile();
    void loadLeaderboard();
  }, [loadProfile, loadLeaderboard]);

  const displayEntries = useMemo(() => {
    if (entries.length > 0) return entries;
    if (!profile) return [];
    const { shooterBest, matchBest, listenBest } = localGameScores;
    return [
      {
        user_id: "local-user",
        display_name: profile.name || "Bạn",
        total_xp: profile.totalXp || 0,
        streak: profile.streak || 1,
        completed_exams: localExamsCount,
        unlocked_levels_count: profile.unlockedLevels?.length || 1,
        game_shooter_best: shooterBest,
        game_match_best: matchBest,
        game_listen_best: listenBest,
        game_total_score: shooterBest + matchBest + listenBest,
        updated_at: new Date().toISOString(),
      },
    ];
  }, [entries, profile, localExamsCount, localGameScores]);

  const sortedEntries = useMemo(() => {
    if (boardType === "game") {
      const filtered = displayEntries.filter((e) => {
        if (gameSortBy === "shooter") return e.game_shooter_best > 0;
        if (gameSortBy === "match") return e.game_match_best > 0;
        if (gameSortBy === "listen") return e.game_listen_best > 0;
        return e.game_total_score > 0;
      });
      filtered.sort((a, b) => {
        if (gameSortBy === "shooter") {
          return b.game_shooter_best - a.game_shooter_best || b.game_total_score - a.game_total_score;
        }
        if (gameSortBy === "match") {
          return b.game_match_best - a.game_match_best || b.game_total_score - a.game_total_score;
        }
        if (gameSortBy === "listen") {
          return b.game_listen_best - a.game_listen_best || b.game_total_score - a.game_total_score;
        }
        return b.game_total_score - a.game_total_score || b.total_xp - a.total_xp;
      });
      return filtered;
    }

    const filtered = displayEntries.filter((e) => {
      if (learningSortBy === "exams") return e.completed_exams > 0;
      if (learningSortBy === "streak") return e.total_xp > 0 || e.completed_exams > 0 || e.streak > 1;
      return e.total_xp > 0;
    });
    filtered.sort((a, b) => {
      if (learningSortBy === "streak") return b.streak - a.streak || b.total_xp - a.total_xp;
      if (learningSortBy === "exams") {
        return b.completed_exams - a.completed_exams || b.total_xp - a.total_xp;
      }
      return b.total_xp - a.total_xp || b.streak - a.streak;
    });
    return filtered;
  }, [displayEntries, boardType, learningSortBy, gameSortBy]);

  const myRank = useMemo(() => {
    if (entries.length === 0) return sortedEntries.length > 0 ? 1 : null;
    if (!currentUserId) return null;
    const idx = sortedEntries.findIndex((e) => e.user_id === currentUserId);
    return idx >= 0 ? idx + 1 : null;
  }, [entries.length, currentUserId, sortedEntries]);

  const topThree = sortedEntries.slice(0, 3);

  const getGamePrimaryScore = (entry: LeaderboardEntry) => {
    if (gameSortBy === "shooter") return `${entry.game_shooter_best} điểm`;
    if (gameSortBy === "match") return `${entry.game_match_best} điểm`;
    if (gameSortBy === "listen") return `${entry.game_listen_best} điểm`;
    return `${entry.game_total_score} điểm`;
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-7">
      {/* Header */}
      <section className="rounded-3xl bg-gradient-to-br from-white via-parchment-50 to-amber-50/70 border border-parchment-300 shadow-soft p-6 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-ink-light hover:text-celadon transition-colors"
            >
              <ArrowLeft size={15} />
              <span>Quay lại trang chủ</span>
            </Link>
            <h1 className="text-2xl sm:text-3xl font-black text-ink flex items-center gap-2.5">
              <Trophy className="text-gilt-deep" size={28} />
              <span>Bảng xếp hạng học viên</span>
            </h1>
            <p className="text-xs sm:text-sm text-ink-light">
              So tài cùng các học viên khác qua thành tích học tập và điểm kỷ lục Mini Game Hán tự.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {myRank !== null && (
              <div className="px-4 py-2.5 rounded-2xl bg-white border border-parchment-300 shadow-sm text-center">
                <div className="text-[10px] font-bold uppercase text-ink-muted">
                  {boardType === "learning" ? "Hạng học tập" : "Hạng chơi game"}
                </div>
                <div className="text-xl font-black text-celadon-700">#{myRank}</div>
              </div>
            )}
            <button
              type="button"
              onClick={loadLeaderboard}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-100 text-ink font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              <RefreshCw size={15} className={loading ? "animate-spin" : ""} />
              <span>Làm mới</span>
            </button>
          </div>
        </div>
      </section>

      {errorMsg && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-4 py-3 text-xs text-amber-900 space-y-1">
          <div className="font-bold">
            Đang hiển thị dữ liệu cục bộ của riêng bạn vì chưa đọc được bảng xếp hạng chung trên Supabase.
          </div>
          <div>
            Hãy copy toàn bộ nội dung file <code>supabase/schema.sql</code> và chạy trong{" "}
            <strong>Supabase Dashboard → SQL Editor</strong>, sau đó bấm <strong>Làm mới</strong>.
          </div>
          <div className="text-[11px] text-amber-700/90">Chi tiết: {errorMsg}</div>
        </div>
      )}

      {/* Primary Board Switcher: Learning vs Game */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setBoardType("learning")}
          className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-3.5 ${
            boardType === "learning"
              ? "bg-white border-celadon shadow-soft"
              : "bg-parchment-100/70 border-parchment-300 hover:bg-white"
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              boardType === "learning" ? "bg-celadon text-white" : "bg-parchment-200 text-ink-light"
            }`}
          >
            <BookOpen size={20} />
          </div>
          <div className="min-w-0">
            <div className="font-black text-sm sm:text-base text-ink">Bảng xếp hạng học tập</div>
            <div className="text-[11px] sm:text-xs text-ink-light truncate">
              Xếp hạng theo Điểm XP, Streak & Số đề đã làm
            </div>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setBoardType("game")}
          className={`p-4 rounded-2xl border-2 text-left transition-all flex items-center gap-3.5 ${
            boardType === "game"
              ? "bg-white border-gilt-deep shadow-soft"
              : "bg-parchment-100/70 border-parchment-300 hover:bg-white"
          }`}
        >
          <div
            className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
              boardType === "game" ? "bg-gilt-deep text-white" : "bg-parchment-200 text-ink-light"
            }`}
          >
            <Gamepad2 size={20} />
          </div>
          <div className="min-w-0">
            <div className="font-black text-sm sm:text-base text-ink">Bảng xếp hạng chơi game</div>
            <div className="text-[11px] sm:text-xs text-ink-light truncate">
              Kỷ lục Bắn gà, Ghép thẻ 60s & Nghe bắt chữ
            </div>
          </div>
        </button>
      </div>

      {/* Sub-sort Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {boardType === "learning" ? (
          <div className="flex flex-wrap items-center gap-1 bg-parchment-100 p-1 rounded-2xl border border-parchment-300">
            {(
              [
                { id: "xp", label: "Điểm XP" },
                { id: "streak", label: "Chuỗi Streak" },
                { id: "exams", label: "Số đề đã làm" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLearningSortBy(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  learningSortBy === tab.id
                    ? "bg-white text-ink shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1 bg-parchment-100 p-1 rounded-2xl border border-parchment-300">
            {(
              [
                { id: "total", label: "Tổng điểm Game" },
                { id: "shooter", label: "Bắn gà Hán tự" },
                { id: "match", label: "Ghép thẻ 60s" },
                { id: "listen", label: "Nghe bắt chữ" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setGameSortBy(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                  gameSortBy === tab.id
                    ? "bg-white text-ink shadow-sm"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex items-center gap-3">
          {boardType === "game" && (
            <Link
              href="/games"
              className="px-3.5 py-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
            >
              <Gamepad2 size={14} />
              <span>Chơi Mini Game</span>
            </Link>
          )}
          <span className="text-xs font-semibold text-ink-light">
            Tổng số học viên: <strong className="text-ink">{sortedEntries.length}</strong>
          </span>
        </div>
      </div>

      {loading ? (
        <div className="py-16 text-center text-ink-muted">
          <div className="animate-spin w-10 h-10 border-4 border-celadon border-t-transparent rounded-full mx-auto mb-3" />
          Đang tải bảng xếp hạng...
        </div>
      ) : (
        <>
          {/* Elevated 3-Step Golden Podium Stage with Panda Mascot */}
          <section className="relative rounded-[2rem] bg-[radial-gradient(ellipse_at_top,_rgba(253,230,138,0.5),_rgba(255,255,255,0.96)_62%,_#faf6ee_100%)] border border-amber-200/80 shadow-soft px-3 pt-7 pb-7 sm:px-10 sm:pt-9 sm:pb-9 overflow-hidden">
              {/* Soft spotlight halo behind #1 */}
              <div className="pointer-events-none absolute top-6 left-1/2 -translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-amber-300/20 blur-3xl" />

              {/* Top Pill Banner */}
              <div className="flex justify-center mb-2 sm:mb-4 relative z-10">
                <div className="px-6 py-1.5 rounded-full bg-white/95 backdrop-blur border-2 border-amber-400 shadow-sm text-xs sm:text-sm font-black tracking-widest uppercase text-amber-900 inline-flex items-center gap-2">
                  <Crown size={16} className="text-amber-500 fill-amber-400" />
                  <span>{boardType === "game" ? "TOP GAMER" : "TOP HỌC VIÊN"}</span>
                </div>
              </div>

              {/* Confetti ribbons around mascot */}
              <div className="pointer-events-none relative max-w-md mx-auto h-0 z-10">
                <span className="absolute left-6 sm:left-10 top-3 w-3.5 h-1.5 rounded-full bg-sky-400 -rotate-45 shadow-sm" />
                <span className="absolute left-3 sm:left-6 top-16 w-2.5 h-2.5 rounded-sm bg-rose-400 rotate-12" />
                <span className="absolute left-10 sm:left-14 top-28 w-3 h-1.5 rounded-full bg-amber-400 rotate-45" />
                <span className="absolute right-6 sm:right-10 top-3 w-2.5 h-2.5 rounded-sm bg-rose-400 rotate-12" />
                <span className="absolute right-3 sm:right-6 top-16 w-3.5 h-1.5 rounded-full bg-amber-400 -rotate-12 shadow-sm" />
                <span className="absolute right-10 sm:right-14 top-28 w-3 h-1.5 rounded-full bg-sky-400 rotate-45" />
                <span className="absolute left-20 top-36 w-2.5 h-1.5 rounded-full bg-violet-400 -rotate-12" />
                <span className="absolute right-20 top-36 w-2.5 h-1.5 rounded-full bg-emerald-400 rotate-12" />
              </div>

              {/* 3-Step Golden Stage (2 - 1 - 3) */}
              <div className="relative z-10 grid grid-cols-3 items-end max-w-2xl mx-auto pt-1 gap-1 sm:gap-2">
                {[1, 0, 2].map((rankIdx) => {
                  const entry = topThree[rankIdx];
                  const isFirst = rankIdx === 0;
                  const isSecond = rankIdx === 1;
                  const isMe =
                    entry && (entry.user_id === currentUserId || entry.user_id === "local-user");

                  const pedestalHeight = isFirst
                    ? "h-40 sm:h-48"
                    : isSecond
                    ? "h-28 sm:h-32"
                    : "h-24 sm:h-28";

                  const primaryValue = entry
                    ? boardType === "learning"
                      ? learningSortBy === "streak"
                        ? `${entry.streak} ngày`
                        : learningSortBy === "exams"
                        ? `${entry.completed_exams} đề`
                        : `${entry.total_xp} XP`
                      : getGamePrimaryScore(entry)
                    : null;

                  return (
                    <div key={entry?.user_id || `empty-${rankIdx}`} className="flex flex-col items-center">
                      {/* Above Pedestal: PandaMascot for #1, Compact Player Card for #2 & #3 */}
                      {isFirst ? (
                        <div className="relative flex flex-col items-center -mb-2.5 z-20">
                          <PandaMascot
                            action="celebrate"
                            className="w-28 h-24 sm:w-40 sm:h-36 drop-shadow-[0_10px_14px_rgba(180,83,9,0.18)]"
                          />
                        </div>
                      ) : (
                        <div className="mb-2.5 sm:mb-3 w-full px-1 flex flex-col items-center">
                          {entry ? (
                            <div className="flex flex-col items-center gap-1 max-w-full">
                              <div
                                className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full font-black text-sm sm:text-base flex items-center justify-center shadow-md border-2 border-white ${
                                  isSecond
                                    ? "bg-gradient-to-br from-slate-500 to-slate-700 text-white"
                                    : "bg-gradient-to-br from-orange-500 to-amber-700 text-white"
                                }`}
                              >
                                {entry.display_name.slice(0, 1).toUpperCase()}
                              </div>
                              <div className="text-center max-w-full">
                                <div className="font-black text-[11px] sm:text-xs text-ink truncate flex items-center justify-center gap-1">
                                  <span className="truncate max-w-[78px] sm:max-w-[125px]">
                                    {entry.display_name}
                                  </span>
                                  {isMe && (
                                    <span className="px-1.5 py-0.5 rounded-full bg-celadon text-white text-[9px] font-black shrink-0">
                                      Bạn
                                    </span>
                                  )}
                                </div>
                                <div className="text-[10px] sm:text-xs font-extrabold text-amber-700 tabular-nums">
                                  {primaryValue}
                                </div>
                              </div>
                            </div>
                          ) : (
                            <div className="px-2.5 py-1 rounded-full border border-dashed border-amber-300/80 bg-white/70 text-[10px] sm:text-[11px] font-semibold text-ink-muted">
                              Đang chờ #{rankIdx + 1}
                            </div>
                          )}
                        </div>
                      )}

                      {/* 3D Top Bevel Lip */}
                      <div
                        className={`w-full h-3 sm:h-4 rounded-t-xl border-t border-x ${
                          isFirst
                            ? "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 border-amber-300 z-10 shadow-sm"
                            : "bg-gradient-to-r from-amber-200/80 via-yellow-100/90 to-amber-200/80 border-amber-300/70"
                        } flex items-center justify-center`}
                      >
                        {isFirst && (
                          <div className="w-16 sm:w-24 h-1.5 rounded-full bg-amber-900/15" />
                        )}
                      </div>

                      {/* Golden Pedestal Face */}
                      <div
                        className={`w-full ${pedestalHeight} relative flex flex-col items-center justify-between py-3 sm:py-4 px-1.5 sm:px-3 border-x border-b border-amber-500/40 rounded-b-lg overflow-hidden ${
                          isFirst
                            ? "z-10 bg-gradient-to-b from-amber-300 via-yellow-400 to-amber-500 shadow-[0_14px_30px_-8px_rgba(245,158,11,0.55)]"
                            : isSecond
                            ? "bg-gradient-to-b from-amber-300/90 via-amber-400/90 to-amber-500/95 shadow-md"
                            : "bg-gradient-to-b from-amber-300/80 via-amber-400/85 to-amber-500/90 shadow-md"
                        }`}
                      >
                        {/* Gloss diagonal highlight */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-white/35" />

                        {/* Corner rivets */}
                        <span className="absolute top-2 left-2 w-1.5 h-1.5 rounded-full bg-amber-700/30" />
                        <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-700/30" />
                        <span className="absolute bottom-2 left-2 w-1.5 h-1.5 rounded-full bg-amber-800/30" />
                        <span className="absolute bottom-2 right-2 w-1.5 h-1.5 rounded-full bg-amber-800/30" />

                        {/* Center Orange-Gold Medallion Number */}
                        <div
                          className={`relative z-10 ${
                            isFirst
                              ? "w-14 h-14 sm:w-20 sm:h-20 text-2xl sm:text-4xl mt-0.5"
                              : isSecond
                              ? "w-12 h-12 sm:w-16 sm:h-16 text-xl sm:text-3xl my-auto"
                              : "w-11 h-11 sm:w-14 sm:h-14 text-lg sm:text-2xl my-auto"
                          } rounded-full bg-gradient-to-b from-orange-500 to-orange-600 border-2 border-amber-200/80 shadow-md flex items-center justify-center font-black text-white`}
                        >
                          {rankIdx + 1}
                        </div>

                        {/* Glassmorphic Winner Plaque inside #1 Pedestal */}
                        {isFirst && entry && (
                          <div className="relative z-10 w-full rounded-xl bg-white/90 backdrop-blur-sm border border-amber-200 px-2 py-1.5 text-center shadow-sm">
                            <div className="font-black text-[11px] sm:text-xs text-ink truncate flex items-center justify-center gap-1">
                              <span className="truncate">{entry.display_name}</span>
                              {isMe && (
                                <span className="px-1.5 py-0.5 rounded-full bg-celadon text-white text-[8px] font-black shrink-0">
                                  Bạn
                                </span>
                              )}
                            </div>
                            <div className="text-[10px] sm:text-xs font-black text-amber-700 tabular-nums">
                              {primaryValue}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Stage Ground Shadow */}
              <div className="max-w-2xl mx-auto h-3 bg-gradient-to-r from-transparent via-amber-900/15 to-transparent rounded-full -mt-1 blur-[2px]" />
            </section>

          {/* Full Ranking List or Empty State */}
          {sortedEntries.length === 0 ? (
            <div className="bg-white rounded-3xl border border-parchment-300 shadow-soft p-8 text-center space-y-3">
              <div className="text-base font-black text-ink">
                {boardType === "game"
                  ? "Chưa có ai ghi điểm ở mục này"
                  : "Chưa có học viên nào có điểm ở mục này"}
              </div>
              <p className="text-xs sm:text-sm text-ink-light max-w-md mx-auto">
                {boardType === "game"
                  ? "Hãy vào chơi Mini Game Hán tự để lập kỷ lục đầu tiên và giành vị trí #1 trên bục vàng!"
                  : "Hãy làm bài luyện tập hoặc thi thử để tích lũy XP và lên bảng xếp hạng."}
              </p>
              <Link
                href={boardType === "game" ? "/games" : "/"}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-celadon hover:bg-celadon-600 text-white font-bold text-xs sm:text-sm transition-colors"
              >
                {boardType === "game" ? "Chơi Mini Game ngay" : "Học ngay"}
              </Link>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-parchment-300 shadow-soft overflow-hidden">
              <div className="divide-y divide-parchment-200">
              {sortedEntries.map((entry, idx) => {
                const isMe = entry.user_id === currentUserId || entry.user_id === "local-user";
                return (
                  <div
                    key={entry.user_id}
                    className={`px-4 sm:px-6 py-4 flex items-center justify-between gap-3 ${
                      isMe ? "bg-celadon-50/60" : "hover:bg-parchment-50/60"
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-xl font-black text-xs flex items-center justify-center shrink-0 ${
                          idx === 0
                            ? "bg-amber-100 text-amber-800"
                            : idx === 1
                            ? "bg-slate-200 text-slate-700"
                            : idx === 2
                            ? "bg-orange-100 text-orange-800"
                            : "bg-parchment-100 text-ink-light"
                        }`}
                      >
                        #{idx + 1}
                      </span>

                      <div className="w-9 h-9 rounded-xl bg-parchment-200 text-ink font-black text-sm flex items-center justify-center shrink-0">
                        {entry.display_name.slice(0, 1).toUpperCase()}
                      </div>

                      <div className="min-w-0">
                        <div className="font-bold text-sm text-ink truncate flex items-center gap-1.5">
                          <span>{entry.display_name}</span>
                          {isMe && (
                            <span className="px-2 py-0.5 rounded-full bg-celadon text-white text-[10px] font-black">
                              Bạn
                            </span>
                          )}
                        </div>
                        {boardType === "learning" ? (
                          <div className="text-[11px] text-ink-light flex items-center gap-2">
                            <span>{getLevelTag(entry.unlocked_levels_count)}</span>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <CheckCircle2 size={11} className="text-celadon" />
                              {entry.completed_exams} đề
                            </span>
                          </div>
                        ) : (
                          <div className="text-[11px] text-ink-light flex flex-wrap items-center gap-x-2 gap-y-0.5">
                            <span>Bắn gà: {entry.game_shooter_best}</span>
                            <span>·</span>
                            <span>Ghép thẻ: {entry.game_match_best}</span>
                            <span>·</span>
                            <span>Nghe chữ: {entry.game_listen_best}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {boardType === "learning" ? (
                      <div className="flex items-center gap-3 sm:gap-5 shrink-0 text-xs sm:text-sm font-black">
                        <span className="inline-flex items-center gap-1 text-gilt-deep">
                          <Flame size={14} className="fill-gilt text-gilt" />
                          {entry.streak}
                        </span>
                        <span className="inline-flex items-center gap-1 text-celadon-700 min-w-[72px] justify-end">
                          <Zap size={14} className="fill-celadon-300 text-celadon" />
                          {entry.total_xp} XP
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 shrink-0 text-xs sm:text-sm font-black text-gilt-deep">
                        <Gamepad2 size={15} />
                        <span>{getGamePrimaryScore(entry)}</span>
                      </div>
                    )}
                  </div>
                );
              })}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
