"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Flame,
  Zap,
  ArrowRight,
  BookMarked,
  Compass,
  CheckCircle2,
  Lock,
  Trophy,
  Sparkles,
  ChevronRight,
  Calendar,
  RotateCcw,
  Mic,
  History,
  Gamepad2,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { repository, REQUIRED_EXAMS_FOR_LEVEL_TEST } from "@/services";
import { DailyMissionProgress, Level, LevelProgressInfo, MistakeEntry } from "@/types";

interface LevelTheme {
  accent: string;
  topBar: string;
  border: string;
  btnBg: string;
  badgeBg: string;
  barFill: string;
}

const LEVEL_THEME: Record<string, LevelTheme> = {
  basic: {
    accent: "text-celadon-700",
    topBar: "bg-celadon",
    border: "border-parchment-300 hover:border-celadon",
    btnBg: "bg-celadon hover:bg-celadon-600",
    badgeBg: "bg-celadon-50 text-celadon-dark border-celadon-200",
    barFill: "from-celadon-300 to-celadon",
  },
  intermediate: {
    accent: "text-gilt-deep",
    topBar: "bg-gilt",
    border: "border-parchment-300 hover:border-gilt",
    btnBg: "bg-gilt-dark hover:bg-gilt-deep",
    badgeBg: "bg-gilt-light text-gilt-deep border-gilt-soft",
    barFill: "from-gilt-soft to-gilt",
  },
  advanced: {
    accent: "text-vermillion",
    topBar: "bg-vermillion",
    border: "border-parchment-300 hover:border-vermillion",
    btnBg: "bg-vermillion hover:bg-vermillion-dark",
    badgeBg: "bg-vermillion-light text-vermillion-deep border-vermillion-soft",
    barFill: "from-vermillion-soft to-vermillion",
  },
};

export default function HomePage() {
  const { profile, isHydrated, loadProfile } = useUserStore();
  const [levels, setLevels] = useState<Level[]>([]);
  const [levelProgresses, setLevelProgresses] = useState<Record<string, LevelProgressInfo>>({});
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [dueSrsCount, setDueSrsCount] = useState(0);
  const [dailyMissions, setDailyMissions] = useState<DailyMissionProgress | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
    const refreshDailyMissions = () => {
      repository
        .getDailyMissionProgress()
        .then(setDailyMissions)
        .catch((error: unknown) => console.error("Lỗi tải nhiệm vụ ngày:", error));
    };
    window.addEventListener("focus", refreshDailyMissions);
    async function fetch() {
      try {
        const lvls = await repository.getLevels();
        setLevels(lvls);
        const progs: Record<string, LevelProgressInfo> = {};
        for (const l of lvls) progs[l.id] = await repository.getLevelProgress(l.id);
        setLevelProgresses(progs);
        setMistakes(await repository.getMistakes());
        setDueSrsCount((await repository.getDueSrsItems()).length);
        setDailyMissions(await repository.getDailyMissionProgress());
      } finally {
        setLoading(false);
      }
    }
    fetch();
    return () => window.removeEventListener("focus", refreshDailyMissions);
  }, [loadProfile]);

  const badMistakes = mistakes.filter((m) => !m.isMastered).length;
  const userName = isHydrated && profile?.name ? profile.name : "Học viên";
  const streak = isHydrated ? profile?.streak || 1 : 1;
  const xp = isHydrated ? profile?.totalXp || 0 : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-10">
      {/* ════════════════════════════════════════════════════════════
          BAND 1: HERO + UNIFIED DAILY GOALS
      ════════════════════════════════════════════════════════════ */}
      <section className="rounded-3xl bg-gradient-to-br from-white via-parchment-50 to-celadon-50/70 border border-parchment-300 shadow-soft p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left: Greeting & Main Actions */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-celadon-dark">
              <span className="w-2 h-2 rounded-full bg-celadon" />
              <span>Luyện tiếng Trung chuẩn HSK</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-ink tracking-tight leading-tight">
              Chào {userName}，
              <span className="text-gradient-green"> 加油学习！</span>
            </h1>

            <p className="text-sm sm:text-base text-ink-light max-w-xl leading-relaxed">
              Luyện 15 phút mỗi ngày với đề chuẩn HSK 1–6, ôn tập ngắt quãng SRS và phản xạ nghe nói thực tế.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Link
                href="/review"
                className="btn-primary text-sm py-2.5 px-5 rounded-xl inline-flex items-center gap-2"
              >
                <RotateCcw size={16} />
                <span>Ôn tập hôm nay ({dueSrsCount} mục)</span>
              </Link>

              <Link
                href="/roadmap"
                className="px-4 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-100 text-ink font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <Calendar size={15} className="text-celadon-dark" />
                <span>Lộ trình tuần</span>
              </Link>

              <Link
                href="/history"
                className="px-4 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-100 text-ink font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <History size={15} className="text-ink-light" />
                <span>Lịch sử bài làm</span>
              </Link>
              <Link
                href="/leaderboard"
                className="px-4 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-100 text-ink font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <Trophy size={15} className="text-gilt-deep" />
                <span>Bảng xếp hạng</span>
              </Link>
            </div>
          </div>

          {/* Right: Unified Stats & Daily Missions Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-parchment-300 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-parchment-200 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-ink-light">
                Mục tiêu hôm nay
              </span>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gilt-light border border-gilt-soft text-gilt-deep text-xs font-black">
                  <Flame size={13} className="fill-gilt text-gilt" />
                  {streak} ngày
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-celadon-50 border border-celadon-200 text-celadon-700 text-xs font-black">
                  <Zap size={13} className="fill-celadon-300 text-celadon" />
                  {xp} XP
                </span>
              </div>
            </div>

            <div className="space-y-3.5">
              <DailyMissionRow
                title="Ôn 10 mục SRS"
                progress={dailyMissions?.reviewsCompleted ?? 0}
                target={10}
                reward={20}
                claimed={dailyMissions?.reviewRewardClaimed ?? false}
                href="/review"
                action="Ôn ngay"
              />
              <DailyMissionRow
                title="Hoàn thành 1 đề"
                progress={dailyMissions?.examsCompleted ?? 0}
                target={1}
                reward={15}
                claimed={dailyMissions?.examRewardClaimed ?? false}
                href="/practice/random-exam-basic?mode=quick"
                action="Làm đề"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          BAND 2: LEVEL PATHS (CORE STUDY)
      ════════════════════════════════════════════════════════════ */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-ink">Lộ trình cấp độ HSK</h2>
            <p className="text-xs sm:text-sm text-ink-light mt-0.5">
              Hoàn thành đủ {REQUIRED_EXAMS_FOR_LEVEL_TEST} đề đạt ≥ 86% để mở khóa bài kiểm tra lên cấp.
            </p>
          </div>
          <Link
            href="/pinyin"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-celadon-700 hover:text-celadon transition-colors"
          >
            <BookMarked size={15} />
            <span>Bảng chữ cái Pinyin cho người mới</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {loading
            ? [0, 1, 2].map((i) => (
                <div key={i} className="rounded-3xl border border-parchment-300 bg-white p-6 space-y-4">
                  <div className="skeleton h-5 w-20 rounded-lg" />
                  <div className="skeleton h-8 w-32 rounded-lg" />
                  <div className="skeleton h-14 rounded-xl" />
                  <div className="skeleton h-10 rounded-xl" />
                </div>
              ))
            : levels.map((lvl) => {
                const prog = levelProgresses[lvl.id] || {
                  totalExams: 16,
                  completedExams: 0,
                  qualifyingExams: 0,
                  percentCompleted: 0,
                  canTakeLevelTest: false,
                  examsNeededForTest: REQUIRED_EXAMS_FOR_LEVEL_TEST,
                  hasPassedLevelTest: false,
                };
                const isUnlocked = isHydrated
                  ? (profile?.unlockedLevels.includes(lvl.id) ?? lvl.id === "basic")
                  : lvl.id === "basic";
                const th = LEVEL_THEME[lvl.id] || LEVEL_THEME.basic;

                return (
                  <div
                    key={lvl.id}
                    className={`rounded-3xl border bg-white overflow-hidden flex flex-col justify-between transition-all duration-200 shadow-soft hover:shadow-medium ${
                      th.border
                    } ${!isUnlocked ? "opacity-80 bg-parchment-50" : ""}`}
                  >
                    <div className={`h-1.5 w-full ${th.topBar}`} />

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className={`badge border ${th.badgeBg} text-xs`}>{lvl.hskSpan}</span>
                          {prog.hasPassedLevelTest ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-celadon-700">
                              <CheckCircle2 size={14} /> Đã qua cấp
                            </span>
                          ) : !isUnlocked ? (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-ink-light">
                              <Lock size={13} /> Đang khóa
                            </span>
                          ) : (
                            <span className="text-xs font-semibold text-ink-light">{lvl.badge}</span>
                          )}
                        </div>

                        <div>
                          <h3 className={`text-xl font-black ${th.accent}`}>{lvl.name}</h3>
                          <p className="text-xs text-ink-light mt-1 leading-relaxed line-clamp-2">
                            {lvl.description}
                          </p>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-xs font-semibold text-ink-light">
                            <span>Tiến độ luyện đề</span>
                            <span className={`font-bold ${th.accent}`}>
                              {prog.completedExams}/{prog.totalExams} đề ({prog.percentCompleted}%)
                            </span>
                          </div>
                          <div className="progress-track">
                            <div
                              className={`progress-fill bg-gradient-to-r ${th.barFill}`}
                              style={{ width: `${prog.percentCompleted}%` }}
                            />
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-xs text-ink-light pt-1">
                          <Trophy size={14} className={`${th.accent} shrink-0`} />
                          {prog.hasPassedLevelTest ? (
                            <span className="text-celadon-dark font-semibold">Đã hoàn thành bài thi lên cấp</span>
                          ) : prog.canTakeLevelTest ? (
                            <span className={`${th.accent} font-bold`}>Đủ điều kiện thi lên cấp!</span>
                          ) : (
                            <span>
                              Cần <strong className="text-ink">{prog.examsNeededForTest} đề</strong> đạt ≥ 86% để mở thi lên cấp
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2 pt-2">
                        {isUnlocked ? (
                          <>
                            <Link
                              href={`/levels/${lvl.id}`}
                              className={`flex items-center justify-center gap-2 w-full py-2.5 px-4 rounded-xl text-sm font-bold text-white transition-all ${th.btnBg}`}
                            >
                              <span>Vào luyện đề</span>
                              <ArrowRight size={15} />
                            </Link>

                            {(prog.canTakeLevelTest || prog.hasPassedLevelTest) && (
                              <Link
                                href={`/level-test/${lvl.id}`}
                                className="flex items-center justify-center gap-1.5 w-full py-2 px-3 rounded-xl text-xs font-bold border border-parchment-300 bg-parchment-50 hover:bg-parchment-100 text-ink transition-colors"
                              >
                                {prog.hasPassedLevelTest ? "Làm lại bài thi lên cấp" : "⚡ Làm bài thi lên cấp"}
                              </Link>
                            )}
                          </>
                        ) : (
                          <button
                            type="button"
                            disabled
                            className="flex items-center justify-center gap-1.5 w-full py-2.5 px-4 rounded-xl text-xs font-bold bg-parchment-200 text-ink-light border border-parchment-300 cursor-not-allowed"
                          >
                            <Lock size={14} />
                            <span>
                              {lvl.id === "intermediate"
                                ? "Đạt ≥ 80% thi lên cấp Cơ bản để mở"
                                : "Đạt ≥ 80% thi lên cấp Trung cấp để mở"}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════════
          BAND 3: COMPACT TOOLS & PRACTICE MODES
      ════════════════════════════════════════════════════════════ */}
      <section className="space-y-3">
        <h2 className="text-sm font-black uppercase tracking-wider text-ink-light">
          Công cụ & Luyện tập bổ trợ
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <UtilityTile
            href="/voice"
            icon={<Mic size={18} className="text-celadon-700" />}
            iconBg="bg-celadon-50 border-celadon-200"
            title="Luyện phát âm AI"
            subtitle="Chấm điểm & sửa từng chữ"
          />
          <UtilityTile
            href="/mistakes"
            icon={<BookMarked size={18} className="text-vermillion" />}
            iconBg="bg-vermillion-light border-vermillion-soft"
            title="Sổ tay câu sai"
            subtitle={badMistakes > 0 ? `${badMistakes} câu cần ôn lại` : "Không có câu sai"}
          />
          <UtilityTile
            href="/placement-test"
            icon={<Compass size={18} className="text-gilt-deep" />}
            iconBg="bg-gilt-light border-gilt-soft"
            title="Kiểm tra đầu vào"
            subtitle="Đánh giá HSK 1–6 (30 câu)"
          />
          <UtilityTile
            href="/games"
            icon={<Gamepad2 size={18} className="text-amber-700" />}
            iconBg="bg-amber-50 border-amber-200"
            title="Mini Game Hán Tự"
            subtitle="Bắn gà, Ghép thẻ & Nghe chữ"
          />
        </div>
      </section>

      {/* Subtle footer note */}
      <p className="text-center text-xs text-ink-light pt-2 border-t border-parchment-200">
        Nội dung biên soạn theo chuẩn từ vựng & ngữ pháp HSK chính thống.{" "}
        <Link href="/sources" className="font-bold text-celadon-700 hover:underline">
          Xem nguồn tham khảo
        </Link>
      </p>
    </div>
  );
}

function UtilityTile({
  href,
  icon,
  iconBg,
  title,
  subtitle,
}: {
  href: string;
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
}) {
  return (
    <Link
      href={href}
      className="group rounded-2xl border border-parchment-300 bg-white hover:border-celadon/60 p-4 flex items-center gap-3.5 transition-all shadow-sm hover:shadow-soft"
    >
      <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${iconBg}`}>
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="font-bold text-sm text-ink truncate group-hover:text-celadon-700 transition-colors">
          {title}
        </div>
        <div className="text-xs text-ink-light truncate">{subtitle}</div>
      </div>
      <ChevronRight size={15} className="text-ink-light/60 group-hover:text-celadon shrink-0" />
    </Link>
  );
}

function DailyMissionRow({
  title,
  progress,
  target,
  reward,
  claimed,
  href,
  action,
}: {
  title: string;
  progress: number;
  target: number;
  reward: number;
  claimed: boolean;
  href: string;
  action: string;
}) {
  const completed = progress >= target;
  const shownProgress = Math.min(progress, target);
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5 font-bold text-ink">
          {completed ? (
            <CheckCircle2 size={15} className="text-celadon shrink-0" />
          ) : (
            <Sparkles size={15} className="text-gilt-deep shrink-0" />
          )}
          <span>{title}</span>
          <span className="text-ink-muted font-medium">
            ({shownProgress}/{target} · +{reward} XP{claimed ? " ✓" : ""})
          </span>
        </div>
        <Link href={href} className="font-bold text-celadon-700 hover:underline shrink-0">
          {completed ? "Xem" : action}
        </Link>
      </div>
      <div
        className="h-2 rounded-full bg-parchment-200 overflow-hidden"
        role="progressbar"
        aria-valuenow={shownProgress}
        aria-valuemin={0}
        aria-valuemax={target}
        aria-label={`${title}: ${shownProgress}/${target}`}
      >
        <div
          className="h-full rounded-full bg-celadon transition-all"
          style={{ width: `${(shownProgress / target) * 100}%` }}
        />
      </div>
    </div>
  );
}
