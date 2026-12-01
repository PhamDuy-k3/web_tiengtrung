"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Gamepad2,
  Timer,
  Trophy,
  Flame,
  Volume2,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import { mockVocabulary, type VocabularyItem } from "@/data/mock";
import { shuffleArray } from "@/lib/shuffle";
import { speechService } from "@/lib/speech";
import { soundService } from "@/lib/sound";
import { triggerConfetti } from "@/components/ui/Confetti";
import { HanziShooterGame } from "@/components/games/HanziShooterGame";
import { syncGameHighScoresToSupabase } from "@/services/supabaseSync";
import { useUserStore } from "@/store/useUserStore";
import type { LevelId } from "@/types";

type GameMode = "shooter" | "match" | "listen";

const SHOOTER_BEST_KEY = "hanyu:minigame:shooter_best";
const MATCH_BEST_KEY = "hanyu:minigame:match_best";
const LISTEN_BEST_KEY = "hanyu:minigame:listen_best";

function filterVocabByLevel(level: LevelId): VocabularyItem[] {
  if (level === "basic") return mockVocabulary.filter((v) => v.hskLevel <= 2);
  if (level === "intermediate") return mockVocabulary.filter((v) => v.hskLevel >= 3 && v.hskLevel <= 4);
  return mockVocabulary.filter((v) => v.hskLevel >= 5);
}

export default function MiniGamesPage() {
  const [mode, setMode] = useState<GameMode>("shooter");
  const [level, setLevel] = useState<LevelId>("basic");

  const pool = useMemo(() => filterVocabByLevel(level), [level]);

  const { profile } = useUserStore();

  // High scores
  const [shooterBest, setShooterBest] = useState(0);
  const [matchBest, setMatchBest] = useState(0);
  const [listenBest, setListenBest] = useState(0);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const sBest = Number(localStorage.getItem(SHOOTER_BEST_KEY) || 0);
    const mBest = Number(localStorage.getItem(MATCH_BEST_KEY) || 0);
    const lBest = Number(localStorage.getItem(LISTEN_BEST_KEY) || 0);
    setShooterBest(sBest);
    setMatchBest(mBest);
    setListenBest(lBest);
    if (sBest > 0 || mBest > 0 || lBest > 0) {
      void syncGameHighScoresToSupabase({
        shooterBest: sBest,
        matchBest: mBest,
        listenBest: lBest,
        displayName: profile?.name,
      });
    }
  }, [profile?.name]);

  const handleNewShooterBest = useCallback(
    (nextScore: number) => {
      setShooterBest(nextScore);
      if (typeof window !== "undefined") {
        localStorage.setItem(SHOOTER_BEST_KEY, String(nextScore));
      }
      void syncGameHighScoresToSupabase({
        shooterBest: nextScore,
        matchBest,
        listenBest,
        displayName: profile?.name,
      });
    },
    [matchBest, listenBest, profile?.name]
  );

  // =========================================================
  // MODE 1: SPEED MATCH (60s)
  // =========================================================
  const [matchRunning, setMatchRunning] = useState(false);
  const [matchFinished, setMatchFinished] = useState(false);
  const [matchTimeLeft, setMatchTimeLeft] = useState(60);
  const [matchScore, setMatchScore] = useState(0);
  const [matchCombo, setMatchCombo] = useState(1);
  const [matchClearedCount, setMatchClearedCount] = useState(0);
  const [roundHanzi, setRoundHanzi] = useState<VocabularyItem[]>([]);
  const [roundMeanings, setRoundMeanings] = useState<VocabularyItem[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<Set<string>>(new Set());
  const [wrongFlashId, setWrongFlashId] = useState<string | null>(null);

  const dealMatchRound = useCallback((sourcePool: VocabularyItem[]) => {
    const picked = shuffleArray(sourcePool).slice(0, 6);
    setRoundHanzi(shuffleArray(picked));
    setRoundMeanings(shuffleArray(picked));
    setSelectedLeftId(null);
    setMatchedIds(new Set());
  }, []);

  const startMatchGame = () => {
    setMatchScore(0);
    setMatchCombo(1);
    setMatchClearedCount(0);
    setMatchTimeLeft(60);
    setMatchFinished(false);
    setMatchRunning(true);
    dealMatchRound(pool);
  };

  useEffect(() => {
    if (!matchRunning) return;
    const timer = setInterval(() => {
      setMatchTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setMatchRunning(false);
          setMatchFinished(true);
          soundService.playFanfare();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [matchRunning]);

  useEffect(() => {
    if (matchFinished && matchScore > matchBest) {
      setMatchBest(matchScore);
      if (typeof window !== "undefined") {
        localStorage.setItem(MATCH_BEST_KEY, String(matchScore));
      }
      void syncGameHighScoresToSupabase({
        shooterBest,
        matchBest: matchScore,
        listenBest,
        displayName: profile?.name,
      });
      triggerConfetti();
    }
  }, [matchFinished, matchScore, matchBest, shooterBest, listenBest, profile?.name]);

  const handleSelectHanzi = (item: VocabularyItem) => {
    if (!matchRunning || matchedIds.has(item.id)) return;
    soundService.playTileClick();
    void speechService.speak(item.hanzi, 0.9);
    setSelectedLeftId(item.id);
  };

  const handleSelectMeaning = (item: VocabularyItem) => {
    if (!matchRunning || !selectedLeftId || matchedIds.has(item.id)) return;
    if (selectedLeftId === item.id) {
      soundService.playSuccess();
      const nextMatched = new Set(matchedIds);
      nextMatched.add(item.id);
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      const earned = 10 * matchCombo;
      setMatchScore((s) => s + earned);
      setMatchCombo((c) => Math.min(5, c + 1));
      setMatchClearedCount((n) => n + 1);

      if (nextMatched.size === roundHanzi.length) {
        setMatchScore((s) => s + 20);
        setTimeout(() => {
          dealMatchRound(pool);
        }, 250);
      }
    } else {
      soundService.playError();
      setMatchCombo(1);
      setWrongFlashId(item.id);
      setTimeout(() => setWrongFlashId(null), 350);
    }
  };

  // =========================================================
  // MODE 2: LISTEN & CATCH (10 rounds)
  // =========================================================
  const [listenRunning, setListenRunning] = useState(false);
  const [listenFinished, setListenFinished] = useState(false);
  const [listenRound, setListenRound] = useState(0);
  const [listenScore, setListenScore] = useState(0);
  const [listenCorrect, setListenCorrect] = useState(0);
  const [listenCombo, setListenCombo] = useState(1);
  const [listenTarget, setListenTarget] = useState<VocabularyItem | null>(null);
  const [listenOptions, setListenOptions] = useState<VocabularyItem[]>([]);
  const [listenPickedId, setListenPickedId] = useState<string | null>(null);

  const setupListenQuestion = useCallback(
    (sourcePool: VocabularyItem[]) => {
      const shuffled = shuffleArray(sourcePool);
      const target = shuffled[0];
      const distractors = shuffled.slice(1, 4);
      setListenTarget(target);
      setListenOptions(shuffleArray([target, ...distractors]));
      setListenPickedId(null);
      void speechService.speak(target.hanzi, 0.85);
    },
    []
  );

  const startListenGame = () => {
    setListenRound(1);
    setListenScore(0);
    setListenCorrect(0);
    setListenCombo(1);
    setListenFinished(false);
    setListenRunning(true);
    setupListenQuestion(pool);
  };

  const handlePickListenOption = (item: VocabularyItem) => {
    if (!listenRunning || listenPickedId || !listenTarget) return;
    setListenPickedId(item.id);

    const isRight = item.id === listenTarget.id;
    let nextScore = listenScore;
    if (isRight) {
      soundService.playSuccess();
      nextScore = listenScore + 15 * listenCombo;
      setListenScore(nextScore);
      setListenCorrect((c) => c + 1);
      setListenCombo((c) => Math.min(5, c + 1));
    } else {
      soundService.playError();
      setListenCombo(1);
    }

    setTimeout(() => {
      if (listenRound >= 10) {
        setListenRunning(false);
        setListenFinished(true);
        soundService.playFanfare();
        if (nextScore > listenBest) {
          setListenBest(nextScore);
          if (typeof window !== "undefined") {
            localStorage.setItem(LISTEN_BEST_KEY, String(nextScore));
          }
          void syncGameHighScoresToSupabase({
            shooterBest,
            matchBest,
            listenBest: nextScore,
            displayName: profile?.name,
          });
          triggerConfetti();
        }
      } else {
        setListenRound((r) => r + 1);
        setupListenQuestion(pool);
      }
    }, 850);
  };

  const switchMode = (nextMode: GameMode) => {
    setMode(nextMode);
    setMatchRunning(false);
    setListenRunning(false);
  };

  const switchLevel = (nextLevel: LevelId) => {
    setLevel(nextLevel);
    setMatchRunning(false);
    setMatchFinished(false);
    setListenRunning(false);
    setListenFinished(false);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-parchment-300 pb-5">
        <div className="space-y-1.5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-ink-light hover:text-celadon transition-colors"
          >
            <ArrowLeft size={16} />
            <span>Quay lại trang chủ</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-ink flex items-center gap-2.5">
            <Gamepad2 className="text-celadon" size={28} />
            <span>Mini Game Hán Tự</span>
          </h1>
          <p className="text-sm text-ink-light">
            Vừa chơi vừa ôn phản xạ từ vựng HSK 1–6 với hiệu ứng âm thanh và tính điểm Combo.
          </p>
        </div>

        {/* High scores */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-3.5 py-2 rounded-2xl bg-amber-50 border border-amber-200 text-center">
            <div className="text-[10px] font-bold text-amber-800 uppercase">Kỷ lục Bắn Gà</div>
            <div className="text-base font-black text-amber-700 flex items-center justify-center gap-1">
              <Trophy size={14} />
              <span>{shooterBest}</span>
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-celadon-50 border border-celadon-200 text-center">
            <div className="text-[10px] font-bold text-celadon-700 uppercase">Ghép thẻ</div>
            <div className="text-base font-black text-celadon-700 flex items-center justify-center gap-1">
              <Trophy size={14} />
              <span>{matchBest}</span>
            </div>
          </div>
          <div className="px-3.5 py-2 rounded-2xl bg-parchment-100 border border-parchment-300 text-center">
            <div className="text-[10px] font-bold text-ink-light uppercase">Nghe chữ</div>
            <div className="text-base font-black text-ink flex items-center justify-center gap-1">
              <Trophy size={14} />
              <span>{listenBest}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Mode & Level Selectors */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => switchMode("shooter")}
            className={`px-4 py-2.5 rounded-2xl text-sm font-bold border transition-all ${
              mode === "shooter"
                ? "bg-celadon text-white border-celadon shadow-soft"
                : "bg-white text-ink border-parchment-300 hover:bg-parchment-100"
            }`}
          >
            1. Bắn Gà Hán Tự
          </button>
          <button
            type="button"
            onClick={() => switchMode("match")}
            className={`px-4 py-2.5 rounded-2xl text-sm font-bold border transition-all ${
              mode === "match"
                ? "bg-celadon text-white border-celadon shadow-soft"
                : "bg-white text-ink border-parchment-300 hover:bg-parchment-100"
            }`}
          >
            2. Ghép Thẻ 60s
          </button>
          <button
            type="button"
            onClick={() => switchMode("listen")}
            className={`px-4 py-2.5 rounded-2xl text-sm font-bold border transition-all ${
              mode === "listen"
                ? "bg-celadon text-white border-celadon shadow-soft"
                : "bg-white text-ink border-parchment-300 hover:bg-parchment-100"
            }`}
          >
            3. Nghe & Bắt Chữ
          </button>
        </div>

        <div className="flex items-center gap-1.5 bg-parchment-100 p-1 rounded-2xl border border-parchment-300">
          {(
            [
              { id: "basic", label: "HSK 1–2" },
              { id: "intermediate", label: "HSK 3–4" },
              { id: "advanced", label: "HSK 5–6" },
            ] as const
          ).map((lv) => (
            <button
              key={lv.id}
              type="button"
              onClick={() => switchLevel(lv.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                level === lv.id
                  ? "bg-white text-ink shadow-sm border border-parchment-300"
                  : "text-ink-light hover:text-ink"
              }`}
            >
              {lv.label}
            </button>
          ))}
        </div>
      </div>

      {/* ==================== GAME 0: HANZI SHOOTER ==================== */}
      {mode === "shooter" && (
        <HanziShooterGame
          pool={pool}
          bestScore={shooterBest}
          onNewBest={handleNewShooterBest}
          showPinyinHint={level === "basic"}
        />
      )}

      {/* ==================== GAME 1: SPEED MATCH ==================== */}
      {mode === "match" && (
        <div className="bg-white rounded-3xl border border-parchment-300 p-6 shadow-card space-y-6">
          {!matchRunning && !matchFinished ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-celadon-50 border border-celadon-200 text-celadon flex items-center justify-center mx-auto">
                <Sparkles size={32} />
              </div>
              <h2 className="text-xl font-black text-ink">Ghép Thẻ Siêu Tốc trong 60 giây</h2>
              <p className="text-sm text-ink-light max-w-md mx-auto">
                Chọn 1 chữ Hán bên trái rồi ghép với nghĩa tiếng Việt tương ứng bên phải. Ghép đúng liên tiếp để nhân điểm Combo tối đa x5!
              </p>
              <button
                type="button"
                onClick={startMatchGame}
                className="px-7 py-3.5 rounded-2xl bg-celadon hover:bg-celadon-600 text-white font-black text-sm shadow-soft transition-all"
              >
                Bắt đầu chơi ngay
              </button>
            </div>
          ) : matchFinished ? (
            <div className="text-center py-8 space-y-5">
              <div className="text-4xl">🏆</div>
              <h2 className="text-2xl font-black text-ink">Hết giờ! Kết quả của bạn</h2>
              <div className="flex justify-center gap-6">
                <div className="px-5 py-3 rounded-2xl bg-celadon-50 border border-celadon-200">
                  <div className="text-xs font-bold text-celadon-700">Tổng điểm</div>
                  <div className="text-3xl font-black text-celadon-700">{matchScore}</div>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="text-xs font-bold text-amber-800">Số cặp đã ghép</div>
                  <div className="text-3xl font-black text-amber-700">{matchClearedCount}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={startMatchGame}
                className="px-6 py-3 rounded-2xl bg-celadon hover:bg-celadon-600 text-white font-bold text-sm inline-flex items-center gap-2"
              >
                <RotateCcw size={16} />
                <span>Chơi lại</span>
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* HUD */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-parchment-50 p-3.5 rounded-2xl border border-parchment-200">
                <div className="flex items-center gap-2 font-black text-ink">
                  <Timer size={18} className={matchTimeLeft <= 10 ? "text-vermillion animate-pulse" : "text-celadon"} />
                  <span className={matchTimeLeft <= 10 ? "text-vermillion" : ""}>{matchTimeLeft}s</span>
                </div>
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black">
                    <Flame size={14} />
                    Combo x{matchCombo}
                  </span>
                  <span className="text-sm font-black text-celadon-700">
                    Điểm: {matchScore}
                  </span>
                </div>
              </div>

              {/* 2-Column Matching Board */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase text-ink-light">Chữ Hán (bấm để nghe)</p>
                  {roundHanzi.map((item) => {
                    const isDone = matchedIds.has(item.id);
                    const isSelected = selectedLeftId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isDone}
                        onClick={() => handleSelectHanzi(item)}
                        className={`w-full p-3.5 rounded-2xl border-2 text-left transition-all flex items-center justify-between ${
                          isDone
                            ? "bg-celadon-50 border-celadon-200 text-celadon-700 opacity-50"
                            : isSelected
                            ? "bg-celadon-50 border-celadon shadow-sm scale-[1.01]"
                            : "bg-white border-parchment-300 hover:border-celadon/60"
                        }`}
                      >
                        <span className="font-chinese text-2xl font-black text-ink">{item.hanzi}</span>
                        <span className="text-xs font-semibold text-ink-light">{item.pinyin}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold uppercase text-ink-light">Nghĩa tiếng Việt</p>
                  {roundMeanings.map((item) => {
                    const isDone = matchedIds.has(item.id);
                    const isWrong = wrongFlashId === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        disabled={isDone}
                        onClick={() => handleSelectMeaning(item)}
                        className={`w-full p-4 rounded-2xl border-2 text-left font-bold text-sm transition-all ${
                          isDone
                            ? "bg-celadon-50 border-celadon-200 text-celadon-700 opacity-50"
                            : isWrong
                            ? "bg-vermillion-light border-vermillion text-vermillion-deep"
                            : "bg-white border-parchment-300 hover:border-amber-400 text-ink"
                        }`}
                      >
                        {item.vietnamese}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ==================== GAME 2: LISTEN & CATCH ==================== */}
      {mode === "listen" && (
        <div className="bg-white rounded-3xl border border-parchment-300 p-6 shadow-card space-y-6">
          {!listenRunning && !listenFinished ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-amber-50 border border-amber-200 text-amber-600 flex items-center justify-center mx-auto">
                <Volume2 size={32} />
              </div>
              <h2 className="text-xl font-black text-ink">Nghe Tiếng Trung & Bắt Đúng Chữ</h2>
              <p className="text-sm text-ink-light max-w-md mx-auto">
                Nghe phát âm tiếng Trung chuẩn qua 10 lượt thử thách và chọn đúng chữ Hán tương ứng để ghi điểm Combo!
              </p>
              <button
                type="button"
                onClick={startListenGame}
                className="px-7 py-3.5 rounded-2xl bg-celadon hover:bg-celadon-600 text-white font-black text-sm shadow-soft transition-all"
              >
                Bắt đầu thử thách
              </button>
            </div>
          ) : listenFinished ? (
            <div className="text-center py-8 space-y-5">
              <div className="text-4xl">🎉</div>
              <h2 className="text-2xl font-black text-ink">Hoàn thành 10 câu Nghe & Bắt chữ!</h2>
              <div className="flex justify-center gap-6">
                <div className="px-5 py-3 rounded-2xl bg-celadon-50 border border-celadon-200">
                  <div className="text-xs font-bold text-celadon-700">Tổng điểm</div>
                  <div className="text-3xl font-black text-celadon-700">{listenScore}</div>
                </div>
                <div className="px-5 py-3 rounded-2xl bg-amber-50 border border-amber-200">
                  <div className="text-xs font-bold text-amber-800">Trả lời đúng</div>
                  <div className="text-3xl font-black text-amber-700">{listenCorrect}/10</div>
                </div>
              </div>
              <button
                type="button"
                onClick={startListenGame}
                className="px-6 py-3 rounded-2xl bg-celadon hover:bg-celadon-600 text-white font-bold text-sm inline-flex items-center gap-2"
              >
                <RotateCcw size={16} />
                <span>Chơi lại</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* HUD */}
              <div className="flex items-center justify-between bg-parchment-50 p-3.5 rounded-2xl border border-parchment-200">
                <span className="text-sm font-black text-ink">Câu {listenRound} / 10</span>
                <div className="flex items-center gap-3">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-black">
                    <Flame size={14} />
                    Combo x{listenCombo}
                  </span>
                  <span className="text-sm font-black text-celadon-700">Điểm: {listenScore}</span>
                </div>
              </div>

              {/* Audio prompt */}
              <div className="text-center space-y-3 py-2">
                <button
                  type="button"
                  onClick={() => listenTarget && speechService.speak(listenTarget.hanzi, 0.8)}
                  className="w-20 h-20 rounded-full bg-celadon hover:bg-celadon-600 text-white flex items-center justify-center mx-auto shadow-lg transition-transform active:scale-95"
                  aria-label="Nghe lại từ"
                >
                  <Volume2 size={34} />
                </button>
                <p className="text-xs font-bold text-ink-light">
                  Bấm vào loa để nghe lại · Chọn chữ Hán bạn vừa nghe
                </p>
              </div>

              {/* 4 Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {listenOptions.map((opt) => {
                  const isPicked = listenPickedId === opt.id;
                  const isTarget = listenTarget?.id === opt.id;
                  const showFeedback = Boolean(listenPickedId);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={showFeedback}
                      onClick={() => handlePickListenOption(opt)}
                      className={`p-5 rounded-2xl border-2 text-left transition-all flex items-center justify-between gap-3 ${
                        showFeedback && isTarget
                          ? "bg-celadon-50 border-celadon text-celadon-800"
                          : showFeedback && isPicked && !isTarget
                          ? "bg-vermillion-light border-vermillion text-vermillion-deep"
                          : "bg-white border-parchment-300 hover:border-celadon text-ink"
                      }`}
                    >
                      <div>
                        <div className="font-chinese text-2xl font-black">{opt.hanzi}</div>
                        {showFeedback && (
                          <div className="text-xs font-semibold text-ink-light mt-1">
                            {opt.pinyin} · {opt.vietnamese}
                          </div>
                        )}
                      </div>
                      {showFeedback && isTarget && <CheckCircle2 size={20} className="text-celadon shrink-0" />}
                      {showFeedback && isPicked && !isTarget && <XCircle size={20} className="text-vermillion shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
