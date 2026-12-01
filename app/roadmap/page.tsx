"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Compass,
  Clock,
  AlertTriangle,
  Sparkles,
  RotateCcw,
  ChevronRight,
  ChevronDown,
  Copy,
  Check,
  Lock,
  CheckCircle2,
  ShieldCheck,
  BookMarked,
  ArrowRight,
} from "lucide-react";
import {
  generateAssessmentRoadmap,
  GenerateRoadmapResponse,
  RoadmapLesson,
} from "@/lib/assessmentEngine";
import { useUserStore } from "@/store/useUserStore";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { formatDate } from "@/lib/utils";
import {
  getRoadmapProgress,
  ROADMAP_PREVIEW_STORAGE_KEY,
  type RoadmapProgressRecord,
} from "@/lib/roadmapStudy";

const ASSESSMENT_STORAGE_KEY = "hanyu:assessment_result";
const SAVED_ROADMAP_STORAGE_KEY = "hanyu:saved_roadmap";

interface StoredAssessment {
  verified_level: number;
  weak_points?: string[];
  weak_skills?: string[];
  completedAt?: string;
}

interface SavedRoadmapRecord {
  roadmap: GenerateRoadmapResponse;
  verifiedLevel: number;
  targetLevel: number;
  dailyMinutes: number;
  weakPoints: string[];
  weakSkills: string[];
  assessmentCompletedAt?: string;
  lockedAt: string;
}

function isSavedRoadmapRecord(value: unknown): value is SavedRoadmapRecord {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.lockedAt === "string" &&
    typeof v.verifiedLevel === "number" &&
    typeof v.targetLevel === "number" &&
    typeof v.dailyMinutes === "number" &&
    !!v.roadmap &&
    typeof v.roadmap === "object"
  );
}

export default function RoadmapPage() {
  const { loadProfile } = useUserStore();

  const [hydrated, setHydrated] = useState(false);
  const [savedRecord, setSavedRecord] = useState<SavedRoadmapRecord | null>(null);
  const [hasAssessment, setHasAssessment] = useState(false);
  const [assessmentCompletedAt, setAssessmentCompletedAt] = useState<string | undefined>();

  // Setup state (only editable when roadmap is not locked yet, or right after retaking placement test)
  const [verifiedLevel, setVerifiedLevel] = useState<number>(0);
  const [targetLevel, setTargetLevel] = useState<number>(3);
  const [dailyMinutes, setDailyMinutes] = useState<number>(30);
  const [weakPoints, setWeakPoints] = useState<string[]>([]);
  const [weakSkills, setWeakSkills] = useState<string[]>(["grammar", "reading"]);

  const [copied, setCopied] = useState(false);
  const [roadmapProgress, setRoadmapProgress] = useState<RoadmapProgressRecord>({
    completedLessonIds: [],
    scores: {},
  });

  useEffect(() => {
    loadProfile();

    let latestAssessment: StoredAssessment | null = null;
    try {
      const rawAssessment = localStorage.getItem(ASSESSMENT_STORAGE_KEY);
      if (rawAssessment) {
        const parsed = JSON.parse(rawAssessment);
        if (parsed && typeof parsed.verified_level === "number") {
          latestAssessment = parsed;
        }
      }
    } catch {}

    let existingRecord: SavedRoadmapRecord | null = null;
    try {
      const rawSaved = localStorage.getItem(SAVED_ROADMAP_STORAGE_KEY);
      if (rawSaved) {
        const parsed = JSON.parse(rawSaved);
        if (isSavedRoadmapRecord(parsed)) {
          existingRecord = parsed;
        }
      }
    } catch {}

    // If a newer placement test was completed after the locked roadmap, unlock setup with the new assessment
    const hasNewerAssessment =
      !!latestAssessment &&
      (!existingRecord ||
        (!!latestAssessment.completedAt &&
          (!existingRecord.assessmentCompletedAt ||
            latestAssessment.completedAt > existingRecord.assessmentCompletedAt)));

    if (existingRecord && !hasNewerAssessment) {
      setSavedRecord(existingRecord);
      setVerifiedLevel(existingRecord.verifiedLevel);
      setTargetLevel(existingRecord.targetLevel);
      setDailyMinutes(existingRecord.dailyMinutes);
      setWeakPoints(existingRecord.weakPoints);
      setWeakSkills(existingRecord.weakSkills);
      setHasAssessment(!!latestAssessment);
      setAssessmentCompletedAt(existingRecord.assessmentCompletedAt);
    } else if (latestAssessment) {
      const assessed = Math.min(5, Math.max(0, latestAssessment.verified_level));
      setSavedRecord(null);
      setHasAssessment(true);
      setAssessmentCompletedAt(latestAssessment.completedAt);
      setVerifiedLevel(assessed);
      setTargetLevel(Math.min(6, Math.max(assessed + 1, 3)));
      setWeakPoints(Array.isArray(latestAssessment.weak_points) ? latestAssessment.weak_points : []);
      setWeakSkills(
        Array.isArray(latestAssessment.weak_skills) && latestAssessment.weak_skills.length > 0
          ? latestAssessment.weak_skills
          : ["grammar", "reading"]
      );
    } else {
      // No assessment and no locked roadmap yet -> start at HSK 0
      setSavedRecord(null);
      setHasAssessment(false);
      setVerifiedLevel(0);
      setTargetLevel(3);
      setDailyMinutes(30);
    }

    setHydrated(true);
  }, [loadProfile]);

  const previewRoadmap = useMemo(
    () =>
      generateAssessmentRoadmap({
        verified_level: verifiedLevel,
        target_level: targetLevel,
        daily_minutes: dailyMinutes,
        weak_points: weakPoints,
        weak_skills: weakSkills,
      }),
    [verifiedLevel, targetLevel, dailyMinutes, weakPoints, weakSkills]
  );

  const activeRoadmap = savedRecord ? savedRecord.roadmap : previewRoadmap;
  const isLocked = !!savedRecord;
  const roadmapKey = savedRecord ? savedRecord.lockedAt : "preview";

  const [expandedWeeks, setExpandedWeeks] = useState<Record<number, boolean>>({});
  const [didInitExpand, setDidInitExpand] = useState(false);

  useEffect(() => {
    if (!hydrated || didInitExpand || !activeRoadmap?.weeks.length) return;
    const firstActiveWeek =
      activeRoadmap.weeks.find((w) =>
        w.lessons.some((l) => !roadmapProgress.completedLessonIds.includes(l.id))
      )?.week ?? activeRoadmap.weeks[0].week;
    setExpandedWeeks({ [firstActiveWeek]: true });
    setDidInitExpand(true);
  }, [hydrated, didInitExpand, activeRoadmap, roadmapProgress.completedLessonIds]);

  const toggleWeek = (weekNum: number) => {
    setExpandedWeeks((prev) => ({ ...prev, [weekNum]: !prev[weekNum] }));
  };

  const allExpanded =
    Boolean(activeRoadmap?.weeks.length) &&
    activeRoadmap!.weeks.every((w) => expandedWeeks[w.week]);

  const toggleAllWeeks = () => {
    if (!activeRoadmap?.weeks.length) return;
    const nextState: Record<number, boolean> = {};
    for (const w of activeRoadmap.weeks) {
      nextState[w.week] = !allExpanded;
    }
    setExpandedWeeks(nextState);
  };

  useEffect(() => {
    if (!hydrated || isLocked) return;
    try {
      localStorage.setItem(ROADMAP_PREVIEW_STORAGE_KEY, JSON.stringify(previewRoadmap));
    } catch {}
  }, [hydrated, isLocked, previewRoadmap]);

  useEffect(() => {
    if (!hydrated) return;
    const syncProgress = () => setRoadmapProgress(getRoadmapProgress(roadmapKey));
    syncProgress();
    window.addEventListener("focus", syncProgress);
    return () => window.removeEventListener("focus", syncProgress);
  }, [hydrated, roadmapKey]);

  const allLessons = activeRoadmap.weeks.flatMap((week) => week.lessons);
  const completedCount = allLessons.filter((lesson) =>
    roadmapProgress.completedLessonIds.includes(lesson.id)
  ).length;
  const nextPendingLesson =
    allLessons.find((lesson) => !roadmapProgress.completedLessonIds.includes(lesson.id)) ??
    allLessons[0];

  const handleConfirmAndSave = () => {
    const record: SavedRoadmapRecord = {
      roadmap: previewRoadmap,
      verifiedLevel,
      targetLevel,
      dailyMinutes,
      weakPoints,
      weakSkills,
      assessmentCompletedAt,
      lockedAt: new Date().toISOString(),
    };
    setSavedRecord(record);
    try {
      localStorage.setItem(SAVED_ROADMAP_STORAGE_KEY, JSON.stringify(record));
    } catch {}
  };

  const handleCopyJson = () => {
    if (!activeRoadmap) return;
    navigator.clipboard.writeText(JSON.stringify(activeRoadmap, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const getLessonBadge = (type: RoadmapLesson["type"]) => {
    switch (type) {
      case "new":
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-celadon-100 text-celadon-dark border border-celadon-200">Bài mới</span>;
      case "review":
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-gilt-light text-gilt-deep border border-gilt-soft">Ôn tập</span>;
      case "test":
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-vermillion-light text-vermillion-deep border border-vermillion-soft">Kiểm tra</span>;
      case "remedial":
        return <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-purple-100 text-purple-700 border border-purple-200">Củng cố điểm yếu</span>;
    }
  };

  const targetOptions = [1, 2, 3, 4, 5, 6]
    .filter((l) => l > verifiedLevel)
    .map((lvl) => ({
      value: lvl,
      label: `Chinh phục HSK ${lvl}`,
    }));

  if (!hydrated) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center text-ink-muted">
        <div className="animate-spin w-10 h-10 border-4 border-celadon border-t-transparent rounded-full mx-auto mb-3" />
        Đang tải lộ trình học của bạn...
      </div>
    );
  }

  const progressPercent = allLessons.length > 0 ? Math.round((completedCount / allLessons.length) * 100) : 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-8">
      {/* ================= Unified Hero + Progress Card ================= */}
      <section className="rounded-3xl bg-gradient-to-br from-white via-parchment-50 to-celadon-50/70 border border-parchment-300 shadow-soft p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-celadon-dark">
                <Compass size={14} />
                Lộ trình học theo tuần
              </span>
              {isLocked && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-celadon-100 text-celadon-dark border border-celadon-200">
                  <Lock size={11} />
                  Đã lưu cố định
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-ink leading-tight">
              Lộ trình chinh phục HSK cá nhân hóa
            </h1>

            <p className="text-sm text-ink-light leading-relaxed">
              {activeRoadmap?.summary ||
                "Thiết kế thông minh theo tuần, tập trung bồi đắp lỗ hổng kiến thức và bám sát chuẩn HSK chính thức."}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {nextPendingLesson && (
                <Link
                  href={`/roadmap/lesson/${nextPendingLesson.id}`}
                  className="btn-primary text-sm py-2.5 px-5 rounded-xl inline-flex items-center gap-2"
                >
                  <span>{completedCount > 0 ? "Học bài tiếp theo" : "Bắt đầu bài đầu tiên"}</span>
                  <ArrowRight size={15} />
                </Link>
              )}

              <Link
                href="/pinyin"
                className="px-4 py-2.5 rounded-xl border border-celadon-200 bg-celadon-50 hover:bg-celadon-100 text-celadon-700 font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <BookMarked size={15} />
                <span>Bảng Pinyin nhập môn</span>
              </Link>

              <Link
                href="/placement-test"
                className="px-4 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-100 text-ink font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 transition-colors"
              >
                <RotateCcw size={14} className="text-ink-light" />
                <span>{isLocked || hasAssessment ? "Thi xếp lớp lại" : "Thi xếp lớp"}</span>
              </Link>

              <button
                type="button"
                onClick={handleCopyJson}
                className="px-3.5 py-2.5 rounded-xl border border-parchment-300 bg-white hover:bg-parchment-100 text-ink-light hover:text-ink font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                title="Sao chép lộ trình chuẩn định dạng JSON"
              >
                {copied ? <Check size={14} className="text-celadon" /> : <Copy size={14} />}
                <span>{copied ? "Đã chép" : "JSON"}</span>
              </button>
            </div>
          </div>

          {/* Right: Compact Progress Card */}
          <div className="lg:col-span-5 rounded-2xl bg-white border border-parchment-300 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between border-b border-parchment-200 pb-3">
              <span className="text-xs font-black uppercase tracking-wider text-ink-light">
                {isLocked ? "Tiến độ hiện tại" : "Bản xem trước lộ trình"}
              </span>
              <span className="text-xs font-bold text-celadon-700 bg-celadon-50 px-2.5 py-1 rounded-lg border border-celadon-200">
                {activeRoadmap?.total_weeks ?? 0} tuần
              </span>
            </div>

            <div className="space-y-2">
              <div className="flex items-baseline justify-between">
                <span className="text-2xl font-black text-ink">
                  {completedCount}
                  <span className="text-sm font-bold text-ink-light">/{allLessons.length} bài học</span>
                </span>
                <span className="text-sm font-black text-celadon-700">{progressPercent}%</span>
              </div>
              <div className="h-2.5 rounded-full bg-parchment-200 overflow-hidden">
                <div
                  className="h-full rounded-full bg-celadon transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            {isLocked && savedRecord && (
              <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                <div className="rounded-xl bg-parchment-50 border border-parchment-200 py-2 px-1">
                  <div className="text-[10px] font-bold text-ink-muted uppercase">Hiện tại</div>
                  <div className="text-xs font-black text-ink mt-0.5">
                    HSK {savedRecord.verifiedLevel}
                  </div>
                </div>
                <div className="rounded-xl bg-celadon-50 border border-celadon-200 py-2 px-1">
                  <div className="text-[10px] font-bold text-celadon-700 uppercase">Mục tiêu</div>
                  <div className="text-xs font-black text-celadon-700 mt-0.5">
                    HSK {savedRecord.targetLevel}
                  </div>
                </div>
                <div className="rounded-xl bg-parchment-50 border border-parchment-200 py-2 px-1">
                  <div className="text-[10px] font-bold text-ink-muted uppercase">Mỗi ngày</div>
                  <div className="text-xs font-black text-ink mt-0.5">
                    {savedRecord.dailyMinutes} phút
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ================= Locked Weak-Points Strip OR One-time Setup Card ================= */}
      {isLocked && savedRecord ? (
        savedRecord.weakPoints.length > 0 && (
          <div className="rounded-2xl bg-white border border-parchment-300 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-bold text-ink flex items-center gap-1.5">
                <AlertTriangle size={14} className="text-amber-600" />
                Điểm yếu ưu tiên tuần 1:
              </span>
              {savedRecord.weakPoints.map((wp, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 font-semibold border border-amber-200"
                >
                  #{wp}
                </span>
              ))}
            </div>
            <span className="text-ink-muted flex items-center gap-1">
              <ShieldCheck size={13} className="text-celadon" />
              Chốt lúc {formatDate(savedRecord.lockedAt)}
            </span>
          </div>
        )
      ) : (
        <div className="bg-white rounded-3xl p-6 border-2 border-celadon-200 shadow-soft space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-parchment-200 pb-3">
            <h2 className="text-base font-black text-ink flex items-center gap-2">
              <Sparkles size={18} className="text-celadon-dark" />
              <span>
                {hasAssessment
                  ? "Thiết lập lộ trình từ kết quả kiểm tra xếp lớp"
                  : "Thiết lập lộ trình học (chọn một lần và lưu cố định)"}
              </span>
            </h2>
            <span className="text-xs font-semibold text-celadon-dark">
              Sau khi lưu sẽ khóa cố định
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-ink-muted mb-1.5 uppercase tracking-wider">
                Trình độ hiện tại
              </label>
              <div className="w-full bg-parchment-100 border border-parchment-300 text-ink rounded-2xl px-4 py-2.5 text-sm font-semibold flex items-center justify-between gap-2">
                <span className="truncate">
                  {verifiedLevel === 0 ? "HSK 0 (Mới bắt đầu)" : `HSK ${verifiedLevel} (Đã xác thực)`}
                </span>
                <Lock size={15} className="shrink-0 text-ink-light" />
              </div>
              <p className="mt-1.5 text-[11px] text-ink-light">
                {hasAssessment ? (
                  <>Lấy tự động từ bài thi xếp lớp gần nhất.</>
                ) : (
                  <>
                    Chưa làm bài test?{" "}
                    <Link href="/placement-test" className="font-bold text-celadon-dark underline">
                      Thi xếp lớp ngay
                    </Link>
                    .
                  </>
                )}
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-muted mb-1.5 uppercase tracking-wider">
                Mục tiêu chinh phục
              </label>
              <CustomSelect
                ariaLabel="Mục tiêu chinh phục"
                value={targetLevel}
                onChange={(val) => setTargetLevel(val)}
                options={targetOptions}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-ink-muted mb-1.5 uppercase tracking-wider">
                Thời gian mỗi ngày
              </label>
              <CustomSelect
                ariaLabel="Thời gian học mỗi ngày"
                value={dailyMinutes}
                onChange={(val) => setDailyMinutes(val)}
                options={[
                  { value: 15, label: "15 phút / ngày (Nhẹ nhàng)" },
                  { value: 30, label: "30 phút / ngày (Khuyên dùng)" },
                  { value: 45, label: "45 phút / ngày (Tăng tốc)" },
                  { value: 60, label: "60 phút / ngày (Cấp tốc)" },
                ]}
              />
            </div>
          </div>

          {weakPoints.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-amber-800 flex items-center gap-1">
                <AlertTriangle size={14} /> Điểm yếu ưu tiên tuần 1:
              </span>
              {weakPoints.map((wp, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 font-semibold border border-amber-200"
                >
                  #{wp}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-parchment-200">
            <p className="text-xs text-ink-light">
              Xem trước bản kế hoạch bên dưới rồi bấm xác nhận để lưu cố định.
            </p>
            <button
              type="button"
              onClick={handleConfirmAndSave}
              className="px-6 py-2.5 rounded-xl bg-celadon hover:bg-celadon-600 text-white font-bold text-sm shadow-soft transition-all inline-flex items-center justify-center gap-2 shrink-0"
            >
              <CheckCircle2 size={17} />
              <span>Xác nhận &amp; Lưu lộ trình</span>
            </button>
          </div>
        </div>
      )}

      {/* ================= Timeline of Weeks (Expandable Accordion) ================= */}
      <div className="space-y-4">
        {activeRoadmap?.weeks.length ? (
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-black uppercase tracking-wider text-ink-light">
              Chi tiết lộ trình ({activeRoadmap.weeks.length} tuần)
            </h2>
            <button
              type="button"
              onClick={toggleAllWeeks}
              className="text-xs font-bold text-celadon-700 hover:underline"
            >
              {allExpanded ? "Thu gọn tất cả" : "Mở tất cả các tuần"}
            </button>
          </div>
        ) : null}

        {activeRoadmap?.weeks.map((week) => {
          const weekDone = week.lessons.filter((l) =>
            roadmapProgress.completedLessonIds.includes(l.id)
          ).length;
          const isExpanded = Boolean(expandedWeeks[week.week]);
          const isWeekCompleted = weekDone === week.lessons.length && week.lessons.length > 0;

          return (
            <section
              key={week.week}
              className="bg-white rounded-3xl border border-parchment-300 shadow-soft overflow-hidden transition-colors"
            >
              <button
                type="button"
                onClick={() => toggleWeek(week.week)}
                aria-expanded={isExpanded}
                className="w-full p-5 sm:p-6 text-left flex items-center gap-4 hover:bg-parchment-50/70 transition-colors"
              >
                <span
                  className={`w-9 h-9 rounded-xl border border-parchment-300 bg-parchment-50 flex items-center justify-center text-ink-light shrink-0 transition-transform duration-200 ${
                    isExpanded ? "rotate-180 bg-celadon-50 border-celadon-200 text-celadon-700" : ""
                  }`}
                >
                  <ChevronDown size={18} />
                </span>

                <div className="space-y-1.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black ${
                        isWeekCompleted ? "bg-celadon text-white" : "bg-ink text-white"
                      }`}
                    >
                      TUẦN {week.week}
                    </span>
                    <span className="text-xs font-bold text-ink-muted">
                      {weekDone}/{week.lessons.length} bài hoàn thành
                    </span>
                    {isWeekCompleted && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-celadon-700">
                        <CheckCircle2 size={13} /> Hoàn tất
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-ink">
                    {week.goal}
                  </h3>
                </div>
              </button>

              {isExpanded && (
                <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-2 border-t border-parchment-200 grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {week.lessons.map((lesson, lIdx) => {
                  const isLessonDone = roadmapProgress.completedLessonIds.includes(lesson.id);
                  const bestScore = roadmapProgress.scores[lesson.id];

                  return (
                    <Link
                      key={lesson.id}
                      href={`/roadmap/lesson/${lesson.id}`}
                      className={`group p-4 rounded-2xl border transition-all flex flex-col justify-between gap-3 ${
                        isLessonDone
                          ? "border-celadon-200 bg-celadon-50/35 hover:bg-white hover:border-celadon"
                          : "border-parchment-200 bg-parchment-50/50 hover:bg-white hover:border-celadon/60"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="w-6 h-6 rounded-lg bg-white border border-parchment-300 text-ink font-black text-xs flex items-center justify-center">
                              {lIdx + 1}
                            </span>
                            {getLessonBadge(lesson.type)}
                            {isLessonDone && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold bg-celadon-100 text-celadon-dark border border-celadon-200">
                                <CheckCircle2 size={11} />
                                {typeof bestScore === "number" ? `${bestScore}%` : "Xong"}
                              </span>
                            )}
                          </div>
                          <span className="text-[11px] text-ink-muted font-semibold flex items-center gap-1 shrink-0">
                            <Clock size={12} />
                            {lesson.estimated_minutes} phút
                          </span>
                        </div>

                        <h3 className="font-bold text-sm text-ink leading-snug group-hover:text-celadon-700 transition-colors">
                          {lesson.topic}
                        </h3>

                        {(lesson.new_words > 0 || lesson.grammar.length > 0) && (
                          <p className="text-xs text-ink-light line-clamp-1">
                            {lesson.new_words > 0 ? `${lesson.new_words} từ mới` : ""}
                            {lesson.new_words > 0 && lesson.grammar.length > 0 ? " · " : ""}
                            {lesson.grammar.length > 0 ? lesson.grammar.join(", ") : ""}
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-parchment-200/70 text-xs">
                        <span className="text-[11px] text-ink-muted font-semibold uppercase">
                          {lesson.skills.join(" · ")}
                        </span>
                        <span className="inline-flex items-center gap-1 font-bold text-celadon-dark group-hover:translate-x-0.5 transition-transform">
                          {isLessonDone ? "Ôn lại" : "Học ngay"}
                          <ChevronRight size={14} />
                        </span>
                      </div>
                    </Link>
                  );
                })}
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
