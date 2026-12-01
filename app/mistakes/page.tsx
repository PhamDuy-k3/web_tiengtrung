"use client";

import React, { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import {
  ShieldAlert,
  RotateCcw,
  CheckCircle2,
  Trash2,
  Filter,
  BookOpen,
  XCircle,
  HelpCircle,
  Sparkles,
  Bookmark,
  BookmarkCheck,
  Star,
  ChevronDown,
} from "lucide-react";
import { repository } from "@/services";
import { MistakeEntry, LevelId, Question } from "@/types";
import { AudioButton, AnswerDiffViewer } from "@/features/quiz";
import { CustomSelect } from "@/components/ui/CustomSelect";
import { getBookmarkedIds, toggleBookmarkId } from "@/lib/bookmarks";

interface BookmarkedItem {
  question: Question;
  examTitle?: string;
  examId?: string;
}

export default function MistakesPage() {
  const [mainTab, setMainTab] = useState<"mistakes" | "bookmarks">("mistakes");
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [bookmarkedItems, setBookmarkedItems] = useState<BookmarkedItem[]>([]);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [loading, setLoading] = useState(true);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Filters
  const [statusFilter, setStatusFilter] = useState<"all" | "active" | "mastered">("active");
  const [levelFilter, setLevelFilter] = useState<"all" | LevelId>("all");
  const [selectedExamId, setSelectedExamId] = useState<string>("all");

  const loadData = async () => {
    try {
      const [mistakesData, examsData] = await Promise.all([
        repository.getMistakes(),
        repository.getAllExams(),
      ]);
      setMistakes(mistakesData);

      // Load bookmarks
      let savedBookmarks: string[] = [];
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("hanyu:bookmarks");
          if (raw) savedBookmarks = JSON.parse(raw);
        } catch (e) {
          console.error(e);
        }
      }

      if (Array.isArray(savedBookmarks) && savedBookmarks.length > 0) {
        const bmSet = new Set(savedBookmarks);
        const bms: BookmarkedItem[] = [];
        for (const exam of examsData) {
          for (const q of exam.questions) {
            if (bmSet.has(q.id)) {
              bms.push({
                question: q,
                examTitle: exam.title,
                examId: exam.id,
              });
            }
          }
        }
        setBookmarkedItems(bms);
      } else {
        setBookmarkedItems([]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleReset = async (questionId: string) => {
    await repository.resetMistake(questionId);
    await loadData();
  };

  const bookmarkedIdSet = useMemo(
    () => new Set(bookmarkedItems.map((item) => item.question.id)),
    [bookmarkedItems]
  );

  const handleToggleBookmark = (question: Question, examTitle?: string) => {
    const next = toggleBookmarkId(question.id);
    if (next.includes(question.id)) {
      setBookmarkedItems((prev) =>
        prev.some((item) => item.question.id === question.id)
          ? prev
          : [{ question, examTitle }, ...prev]
      );
    } else {
      setBookmarkedItems((prev) => prev.filter((item) => item.question.id !== question.id));
    }
  };

  const handleRemoveBookmark = (questionId: string) => {
    toggleBookmarkId(questionId);
    setBookmarkedItems((prev) => prev.filter((item) => item.question.id !== questionId));
  };

  // Helper to extract level from mistake entry
  const getEntryLevel = (m: MistakeEntry): LevelId => {
    if (m.levelId) return m.levelId;
    if (m.question.hskLevel <= 2) return "basic";
    if (m.question.hskLevel <= 4) return "intermediate";
    return "advanced";
  };

  // Unique exams present in mistakes
  const uniqueExams = useMemo(() => {
    const map = new Map<string, string>();
    for (const m of mistakes) {
      if (m.examId && m.examTitle) {
        map.set(m.examId, m.examTitle);
      }
    }
    return Array.from(map.entries()).map(([id, title]) => ({ id, title }));
  }, [mistakes]);

  // Statistics
  const activeCount = mistakes.filter((m) => !m.isMastered).length;
  const masteredCount = mistakes.filter((m) => m.isMastered).length;

  const basicCount = mistakes.filter((m) => getEntryLevel(m) === "basic" && !m.isMastered).length;
  const intermediateCount = mistakes.filter((m) => getEntryLevel(m) === "intermediate" && !m.isMastered).length;
  const advancedCount = mistakes.filter((m) => getEntryLevel(m) === "advanced" && !m.isMastered).length;

  // Filtered mistakes list
  const filtered = useMemo(() => {
    return mistakes.filter((m) => {
      // 1. Status filter
      if (statusFilter === "active" && m.isMastered) return false;
      if (statusFilter === "mastered" && !m.isMastered) return false;

      // 2. Level filter
      const mLevel = getEntryLevel(m);
      if (levelFilter !== "all" && mLevel !== levelFilter) return false;

      // 3. Exam filter
      if (selectedExamId !== "all" && m.examId !== selectedExamId) return false;

      return true;
    });
  }, [mistakes, statusFilter, levelFilter, selectedExamId]);

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-20 text-center text-ink-muted">
        <div className="animate-spin w-10 h-10 border-4 border-celadon border-t-transparent rounded-full mx-auto mb-3"></div>
        Đang tải sổ lỗi sai...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* ================= Unified Header + Tabs ================= */}
      <section className="rounded-3xl bg-white border border-parchment-300 shadow-soft overflow-hidden">
        <div className="p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <span
              className={`p-2.5 rounded-2xl border shrink-0 ${
                mainTab === "mistakes"
                  ? "bg-vermillion-light text-vermillion-deep border-vermillion-soft"
                  : "bg-gilt-light text-gilt-deep border-gilt-soft"
              }`}
            >
              {mainTab === "mistakes" ? (
                <ShieldAlert size={24} />
              ) : (
                <Bookmark size={24} className="fill-current" />
              )}
            </span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-ink">
                {mainTab === "mistakes" ? "Sổ tay câu hay sai" : "Câu hỏi đã ghim"}
              </h1>
              <p className="text-xs sm:text-sm text-ink-light mt-0.5">
                {mainTab === "mistakes"
                  ? "Tự động lưu câu làm sai. Trả lời đúng 3 lần liên tiếp để chuyển sang Đã thuộc."
                  : "Các câu hỏi hay hoặc dễ nhầm bạn đã ghim lại để ôn tập nhanh."}
              </p>
            </div>
          </div>

          {mainTab === "mistakes" && activeCount > 0 && (
            <Link
              href={
                levelFilter === "basic"
                  ? "/practice/mistake-review-exam-basic"
                  : levelFilter === "intermediate"
                  ? "/practice/mistake-review-exam-intermediate"
                  : levelFilter === "advanced"
                  ? "/practice/mistake-review-exam-advanced"
                  : "/practice/mistake-review-exam"
              }
              className="px-5 py-2.5 rounded-xl bg-vermillion hover:bg-vermillion-deep text-white font-bold text-xs sm:text-sm shadow-soft transition-all inline-flex items-center justify-center gap-2 shrink-0"
            >
              <RotateCcw size={16} />
              <span>
                {levelFilter === "basic"
                  ? `Ôn ${basicCount} câu Cơ bản`
                  : levelFilter === "intermediate"
                  ? `Ôn ${intermediateCount} câu Trung cấp`
                  : levelFilter === "advanced"
                  ? `Ôn ${advancedCount} câu Nâng cao`
                  : `Ôn ${activeCount} câu sai ngay`}
              </span>
            </Link>
          )}
        </div>

        {/* Integrated Tab Bar */}
        <div className="px-6 sm:px-7 border-t border-parchment-200 bg-parchment-50/60 flex items-center gap-6">
          <button
            type="button"
            onClick={() => setMainTab("mistakes")}
            className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors inline-flex items-center gap-2 ${
              mainTab === "mistakes"
                ? "border-vermillion text-vermillion-deep"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            <ShieldAlert size={15} />
            <span>Sổ câu sai ({mistakes.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setMainTab("bookmarks")}
            className={`py-3 text-xs sm:text-sm font-bold border-b-2 transition-colors inline-flex items-center gap-2 ${
              mainTab === "bookmarks"
                ? "border-gilt-deep text-gilt-deep"
                : "border-transparent text-ink-muted hover:text-ink"
            }`}
          >
            <Bookmark size={15} className={mainTab === "bookmarks" ? "fill-current" : ""} />
            <span>Câu đã ghim ({bookmarkedItems.length})</span>
          </button>
        </div>
      </section>

      {mainTab === "mistakes" ? (
        <div className="space-y-5">
          {/* ================= Compact Filter Toolbar ================= */}
          <div className="bg-white rounded-2xl p-4 border border-parchment-300 shadow-sm space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLevelFilter("all")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  levelFilter === "all"
                    ? "bg-ink text-white border-ink"
                    : "bg-parchment-50 text-ink-light border-parchment-300 hover:bg-parchment-100"
                }`}
              >
                Tất cả ({mistakes.length})
              </button>
              <button
                type="button"
                onClick={() => setLevelFilter("basic")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  levelFilter === "basic"
                    ? "bg-celadon text-white border-celadon"
                    : "bg-celadon-50 text-celadon-dark border-celadon-200 hover:bg-celadon-100"
                }`}
              >
                Cơ bản ({basicCount})
              </button>
              <button
                type="button"
                onClick={() => setLevelFilter("intermediate")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  levelFilter === "intermediate"
                    ? "bg-gilt text-white border-gilt"
                    : "bg-gilt-light text-gilt-deep border-gilt-soft hover:bg-gilt-soft"
                }`}
              >
                Trung cấp ({intermediateCount})
              </button>
              <button
                type="button"
                onClick={() => setLevelFilter("advanced")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                  levelFilter === "advanced"
                    ? "bg-vermillion text-white border-vermillion"
                    : "bg-vermillion-light text-vermillion-deep border-vermillion-soft hover:bg-vermillion-soft"
                }`}
              >
                Nâng cao ({advancedCount})
              </button>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2.5 border-t border-parchment-200">
              <div className="flex items-center gap-1 bg-parchment-100 p-1 rounded-xl border border-parchment-200 w-fit">
                <button
                  type="button"
                  onClick={() => setStatusFilter("active")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    statusFilter === "active"
                      ? "bg-white text-vermillion-deep shadow-sm"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Cần ôn ({activeCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("mastered")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    statusFilter === "mastered"
                      ? "bg-white text-celadon-dark shadow-sm"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Đã thuộc ({masteredCount})
                </button>
                <button
                  type="button"
                  onClick={() => setStatusFilter("all")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                    statusFilter === "all"
                      ? "bg-white text-ink shadow-sm"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  Tất cả
                </button>
              </div>

              {uniqueExams.length > 0 && (
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-ink-muted font-bold shrink-0 flex items-center gap-1">
                    <BookOpen size={14} />
                    Đề:
                  </span>
                  <CustomSelect
                    ariaLabel="Lọc theo đề thi"
                    size="sm"
                    value={selectedExamId}
                    onChange={(val) => setSelectedExamId(val)}
                    className="min-w-[200px] max-w-xs"
                    options={[
                      { value: "all", label: `Tất cả đề (${uniqueExams.length})` },
                      ...uniqueExams.map((ex) => ({ value: ex.id, label: ex.title })),
                    ]}
                  />
                </div>
              )}
            </div>
          </div>

      {/* ================= Mistakes Cards List ================= */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-parchment-300 shadow-soft space-y-3">
          <div className="text-5xl">🎉</div>
          <h3 className="text-lg font-bold text-ink">
            {statusFilter === "active"
              ? "Tuyệt vời! Không có câu sai nào trong mục đã chọn."
              : "Chưa có câu nào trong danh sách."}
          </h3>
          <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
            Hệ thống sẽ tự động lưu lại các câu bạn chọn sai khi làm bài tập hoặc bài kiểm tra.
          </p>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-block px-6 py-2.5 rounded-2xl bg-celadon text-white font-bold text-xs shadow-soft hover:shadow-md transition-all"
            >
              Vào làm đề mới ngay
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => {
            const q = item.question;
            const entryLevel = getEntryLevel(item);

            const levelBadge =
              entryLevel === "basic" ? (
                <span className="px-2.5 py-0.5 rounded-full bg-celadon-100 text-celadon-dark text-[11px] font-bold border border-celadon-200">
                  🌱 Cơ bản (HSK {q.hskLevel})
                </span>
              ) : entryLevel === "intermediate" ? (
                <span className="px-2.5 py-0.5 rounded-full bg-gilt-light text-gilt-deep text-[11px] font-bold border border-gilt-soft">
                  🌿 Trung cấp (HSK {q.hskLevel})
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-vermillion-light text-vermillion-deep text-[11px] font-bold border border-vermillion-soft">
                  🔥 Nâng cao (HSK {q.hskLevel})
                </span>
              );

            const isExpanded = Boolean(expandedIds[item.questionId]);

            return (
              <div
                key={item.questionId}
                className="bg-white rounded-2xl border border-parchment-300 hover:border-celadon/50 shadow-sm overflow-hidden transition-colors"
              >
                {/* Accordion Header (click to expand) */}
                <div
                  role="button"
                  tabIndex={0}
                  aria-expanded={isExpanded}
                  onClick={() => toggleExpand(item.questionId)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleExpand(item.questionId);
                    }
                  }}
                  className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 cursor-pointer hover:bg-parchment-50/70 transition-colors"
                >
                  <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                    <span
                      className={`w-8 h-8 rounded-xl border border-parchment-300 bg-parchment-50 flex items-center justify-center text-ink-light shrink-0 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 bg-celadon-50 border-celadon-200 text-celadon-700" : ""
                      }`}
                    >
                      <ChevronDown size={16} />
                    </span>

                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {levelBadge}
                        <span className="px-2 py-0.5 rounded-full bg-vermillion-light text-vermillion-deep text-[11px] font-bold">
                          Sai {item.timesWrong} lần
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-parchment-200 text-ink text-[11px] font-semibold">
                          Đúng {item.consecutiveCorrect}/3
                        </span>
                        {item.isMastered && (
                          <span className="px-2 py-0.5 rounded-full bg-celadon-100 text-celadon-dark text-[11px] font-bold border border-celadon-300">
                            ✓ Đã thuộc
                          </span>
                        )}
                        {item.examTitle && (
                          <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-parchment-100 text-ink-light text-[11px] font-semibold border border-parchment-200 truncate max-w-[200px]">
                            {item.examTitle}
                          </span>
                        )}
                      </div>
                      <p className="font-bold text-sm text-ink truncate">
                        {q.prompt}
                      </p>
                    </div>
                  </div>

                  <div
                    className="flex items-center gap-1.5 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => handleToggleBookmark(q, item.examTitle)}
                      title={bookmarkedIdSet.has(item.questionId) ? "Bỏ ghim câu này" : "Ghim câu hỏi này"}
                      className={`px-2.5 py-1.5 rounded-xl border text-xs font-bold inline-flex items-center gap-1 transition-colors ${
                        bookmarkedIdSet.has(item.questionId)
                          ? "bg-gilt text-white border-gilt shadow-soft"
                          : "bg-parchment-100 hover:bg-parchment-200 text-ink-light border-parchment-300"
                      }`}
                    >
                      {bookmarkedIdSet.has(item.questionId) ? (
                        <>
                          <BookmarkCheck size={14} />
                          <span className="hidden sm:inline">Đã ghim</span>
                        </>
                      ) : (
                        <>
                          <Bookmark size={14} />
                          <span className="hidden sm:inline">Ghim</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReset(item.questionId)}
                      title="Xóa câu này khỏi sổ sai"
                      className="p-1.5 rounded-xl text-ink-muted hover:text-vermillion hover:bg-vermillion-light transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Expanded Body */}
                {isExpanded && (
                  <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-parchment-200 space-y-4">
                    <div className="space-y-2.5">
                      <h3 className="font-bold text-base text-ink leading-relaxed">
                        {q.prompt}
                      </h3>

                      {q.chineseText && (
                        <div className="p-3.5 bg-parchment-50 rounded-2xl border border-parchment-200 flex items-center justify-between gap-3">
                          <div>
                            <div className="font-chinese text-2xl font-bold text-ink">
                              {q.chineseText}
                            </div>
                            {q.pinyin && (
                              <div className="text-xs font-semibold text-celadon-dark mt-0.5">
                                {q.pinyin}
                              </div>
                            )}
                          </div>
                          <AudioButton text={q.chineseText} size="sm" />
                        </div>
                      )}
                    </div>

                    <AnswerDiffViewer
                      question={q}
                      userAnswer={item.lastUserAnswer}
                      isCorrect={false}
                    />

                    {q.explanation && (
                      <div className="p-3 bg-parchment-100 rounded-2xl border border-parchment-200 text-xs text-ink-light">
                        💡 <strong>Giải thích:</strong> {q.explanation}
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
        </div>
      ) : (
        /* ================= Bookmarks View ================= */
        <div className="space-y-5">
          {bookmarkedItems.length === 0 ? (
            <div className="bg-white rounded-3xl p-12 text-center border border-parchment-300 shadow-soft space-y-3">
              <div className="text-5xl">🔖</div>
              <h3 className="text-lg font-bold text-ink">
                Bạn chưa ghim câu hỏi nào
              </h3>
              <p className="text-xs sm:text-sm text-ink-muted max-w-md mx-auto">
                Khi làm bài tập hoặc thi thử, bấm vào nút &quot;Ghim câu hỏi&quot; ở góc trên bài tập để lưu lại đây nhé!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {bookmarkedItems.map((item) => {
                const q = item.question;
                const isExpanded = Boolean(expandedIds[`bm:${q.id}`]);
                return (
                  <div
                    key={q.id}
                    className="bg-white rounded-2xl border border-parchment-300 hover:border-gilt/50 shadow-sm overflow-hidden transition-colors"
                  >
                    <div
                      role="button"
                      tabIndex={0}
                      aria-expanded={isExpanded}
                      onClick={() => toggleExpand(`bm:${q.id}`)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          toggleExpand(`bm:${q.id}`);
                        }
                      }}
                      className="p-4 sm:p-5 flex items-start sm:items-center justify-between gap-3 cursor-pointer hover:bg-parchment-50/70 transition-colors"
                    >
                      <div className="flex items-start sm:items-center gap-3 min-w-0 flex-1">
                        <span
                          className={`w-8 h-8 rounded-xl border border-parchment-300 bg-parchment-50 flex items-center justify-center text-ink-light shrink-0 transition-transform duration-200 ${
                            isExpanded ? "rotate-180 bg-gilt-light border-gilt-soft text-gilt-deep" : ""
                          }`}
                        >
                          <ChevronDown size={16} />
                        </span>
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="px-2.5 py-0.5 rounded-full bg-gilt-light text-gilt-deep text-[11px] font-bold border border-gilt-soft">
                              HSK {q.hskLevel}
                            </span>
                            {item.examTitle && (
                              <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-parchment-100 text-ink-light text-[11px] font-semibold border border-parchment-200 truncate max-w-[220px]">
                                {item.examTitle}
                              </span>
                            )}
                          </div>
                          <p className="font-bold text-sm text-ink truncate">
                            {q.prompt}
                          </p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRemoveBookmark(q.id);
                        }}
                        title="Bỏ ghim câu hỏi này"
                        className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-gilt-deep bg-gilt-light hover:bg-gilt hover:text-white transition-all shrink-0"
                      >
                        <Star size={14} className="fill-current" />
                        <span>Bỏ ghim</span>
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="px-4 sm:px-5 pb-5 pt-3 border-t border-parchment-200 space-y-4">
                        <div className="space-y-2.5">
                          <h3 className="font-bold text-base text-ink leading-relaxed">
                            {q.prompt}
                          </h3>

                          {q.chineseText && (
                            <div className="p-3.5 bg-parchment-50 rounded-2xl border border-parchment-200 flex items-center justify-between gap-3">
                              <div>
                                <div className="font-chinese text-2xl font-bold text-ink">
                                  {q.chineseText}
                                </div>
                                {q.pinyin && (
                                  <div className="text-xs font-semibold text-celadon-dark mt-0.5">
                                    {q.pinyin}
                                  </div>
                                )}
                              </div>
                              <AudioButton text={q.chineseText} size="sm" />
                            </div>
                          )}
                        </div>

                        <AnswerDiffViewer
                          question={q}
                          userAnswer={null}
                          isCorrect={false}
                        />

                        {q.explanation && (
                          <div className="p-3 bg-parchment-100 rounded-2xl border border-parchment-200 text-xs text-ink-light">
                            💡 <strong>Giải thích:</strong> {q.explanation}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
