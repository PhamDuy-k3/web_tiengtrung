"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Crosshair,
  Flame,
  Heart,
  Maximize2,
  Minimize2,
  RotateCcw,
  RotateCw,
  Sparkles,
  Trophy,
  Volume2,
  Zap,
} from "lucide-react";
import type { VocabularyItem } from "@/data/mock";
import { shuffleArray } from "@/lib/shuffle";
import { speechService } from "@/lib/speech";
import { soundService } from "@/lib/sound";
import { triggerConfetti } from "@/components/ui/Confetti";

interface HanziShooterGameProps {
  pool: VocabularyItem[];
  bestScore: number;
  onNewBest: (score: number) => void;
  showPinyinHint: boolean;
}

interface EnemyTarget {
  id: string;
  word: VocabularyItem;
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  phase: number;
  isTarget: boolean;
}

interface Bullet {
  x: number;
  y: number;
  vy: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingText {
  x: number;
  y: number;
  text: string;
  color: string;
  life: number;
}

interface Star {
  x: number;
  y: number;
  size: number;
  speed: number;
  alpha: number;
}

const CANVAS_W = 800;
const CANVAS_H = 450;

const STARS: Star[] = Array.from({ length: 48 }, (_, i) => ({
  x: ((i * 137) % (CANVAS_W - 10)) + 5,
  y: ((i * 89) % (CANVAS_H - 10)) + 5,
  size: (i % 3) + 1,
  speed: 0.25 + (i % 3) * 0.25,
  alpha: 0.25 + ((i * 19) % 60) / 100,
}));

export const HanziShooterGame: React.FC<HanziShooterGameProps> = ({
  pool,
  bestScore,
  onNewBest,
  showPinyinHint,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const wasNativeFullscreenRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [autoFire, setAutoFire] = useState(false);
  const [isLandscapeMode, setIsLandscapeMode] = useState(false);
  const [isPortraitViewport, setIsPortraitViewport] = useState(false);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(1);
  const [lives, setLives] = useState(3);
  const [wave, setWave] = useState(1);
  const [currentTarget, setCurrentTarget] = useState<VocabularyItem | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const stateRef = useRef({
    shipX: CANVAS_W / 2,
    shipTilt: 0,
    keys: { left: false, right: false },
    bullets: [] as Bullet[],
    enemies: [] as EnemyTarget[],
    particles: [] as Particle[],
    floatingTexts: [] as FloatingText[],
    score: 0,
    combo: 1,
    lives: 3,
    wave: 1,
    targetWord: null as VocabularyItem | null,
    lastShotAt: 0,
    shakeFrames: 0,
  });

  const spawnWave = useCallback(
    (waveNum: number) => {
      if (pool.length < 4) return;
      const picked = shuffleArray(pool).slice(0, 5);
      const target = picked[0];
      const speedBase = 0.42 + Math.min(waveNum * 0.075, 0.85);
      const spacing = CANVAS_W / (picked.length + 1);

      const enemies: EnemyTarget[] = shuffleArray(picked).map((word, idx) => ({
        id: `${word.id}-${Date.now()}-${idx}`,
        word,
        x: spacing * (idx + 1),
        y: 52 + (idx % 2) * 32,
        vx: (idx % 2 === 0 ? 1 : -1) * (0.55 + Math.random() * 0.45),
        vy: speedBase,
        radius: 34,
        phase: idx * 1.3,
        isTarget: word.id === target.id,
      }));

      stateRef.current.targetWord = target;
      stateRef.current.enemies = enemies;
      stateRef.current.bullets = [];
      setCurrentTarget(target);
      void speechService.speak(target.hanzi, 0.85);
    },
    [pool]
  );

  const startGame = useCallback(() => {
    stateRef.current = {
      shipX: CANVAS_W / 2,
      shipTilt: 0,
      keys: { left: false, right: false },
      bullets: [],
      enemies: [],
      particles: [],
      floatingTexts: [],
      score: 0,
      combo: 1,
      lives: 3,
      wave: 1,
      targetWord: null,
      lastShotAt: 0,
      shakeFrames: 0,
    };
    setScore(0);
    setCombo(1);
    setLives(3);
    setWave(1);
    setFeedback(null);
    setGameOver(false);
    setRunning(true);
    spawnWave(1);
  }, [spawnWave]);

  useEffect(() => {
    setRunning(false);
    setGameOver(false);
    setCurrentTarget(null);
  }, [pool]);

  const fireBullet = useCallback((customX?: number, silent = false) => {
    const now = performance.now();
    if (now - stateRef.current.lastShotAt < 210) return;
    stateRef.current.lastShotAt = now;
    const x = customX ?? stateRef.current.shipX;
    stateRef.current.bullets.push({ x, y: CANVAS_H - 54, vy: -10.5 });
    if (!silent) soundService.playTileClick();
  }, []);

  // Auto-fire interval when enabled
  useEffect(() => {
    if (!running || !autoFire) return;
    const id = setInterval(() => {
      fireBullet(undefined, true);
    }, 340);
    return () => clearInterval(id);
  }, [running, autoFire, fireBullet]);

  // Keyboard controls
  useEffect(() => {
    if (!running) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        stateRef.current.keys.left = true;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        stateRef.current.keys.right = true;
      } else if (e.key === " ") {
        e.preventDefault();
        fireBullet();
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        stateRef.current.keys.left = false;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        stateRef.current.keys.right = false;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [running, fireBullet]);

  // Main 60fps loop
  useEffect(() => {
    if (!running) return;
    let rafId = 0;

    const addParticles = (x: number, y: number, colors: string[]) => {
      for (let i = 0; i < 20; i++) {
        const angle = (Math.PI * 2 * i) / 20 + Math.random() * 0.2;
        const spd = 1.8 + Math.random() * 4.2;
        stateRef.current.particles.push({
          x,
          y,
          vx: Math.cos(angle) * spd,
          vy: Math.sin(angle) * spd,
          life: 28,
          maxLife: 28,
          size: 2.5 + Math.random() * 3,
          color: colors[i % colors.length],
        });
      }
    };

    const endRoundCheck = (finalScore: number) => {
      setRunning(false);
      setGameOver(true);
      soundService.playFanfare();
      if (finalScore > bestScore) {
        onNewBest(finalScore);
        triggerConfetti();
      }
    };

    const loop = (time: number) => {
      const st = stateRef.current;
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      // Move ship smoothly
      if (st.keys.left) {
        st.shipX = Math.max(36, st.shipX - 7);
        st.shipTilt = -0.14;
      } else if (st.keys.right) {
        st.shipX = Math.min(CANVAS_W - 36, st.shipX + 7);
        st.shipTilt = 0.14;
      } else {
        st.shipTilt *= 0.82;
      }

      // Update bullets
      st.bullets = st.bullets
        .map((b) => ({ ...b, y: b.y + b.vy }))
        .filter((b) => b.y > -20);

      // Update enemies
      for (const en of st.enemies) {
        en.x += en.vx;
        en.y += en.vy;
        if (en.x < en.radius + 14 || en.x > CANVAS_W - en.radius - 14) {
          en.vx *= -1;
          en.x = Math.max(en.radius + 14, Math.min(CANVAS_W - en.radius - 14, en.x));
        }
      }

      // Collision detection
      let waveCleared = false;
      let targetMissed = false;

      for (let bi = st.bullets.length - 1; bi >= 0; bi--) {
        const b = st.bullets[bi];
        for (let ei = st.enemies.length - 1; ei >= 0; ei--) {
          const en = st.enemies[ei];
          const dx = b.x - en.x;
          const dy = b.y - en.y;
          if (dx * dx + dy * dy <= (en.radius + 8) * (en.radius + 8)) {
            st.bullets.splice(bi, 1);
            if (en.isTarget) {
              addParticles(en.x, en.y, ["#34D399", "#FBBF24", "#FFFFFF"]);
              soundService.playSuccess();
              const gained = 20 * st.combo;
              st.score += gained;
              st.floatingTexts.push({
                x: en.x,
                y: en.y - 10,
                text: `+${gained}${st.combo > 1 ? ` (x${st.combo})` : ""}`,
                color: "#34D399",
                life: 40,
              });
              st.combo = Math.min(5, st.combo + 1);
              st.wave += 1;
              setScore(st.score);
              setCombo(st.combo);
              setWave(st.wave);
              setFeedback(`Chuẩn xác! ${en.word.hanzi} (${en.word.pinyin}) +${gained}`);
              waveCleared = true;
            } else {
              addParticles(en.x, en.y, ["#EF4444", "#FCA5A5"]);
              st.enemies.splice(ei, 1);
              soundService.playError();
              st.shakeFrames = 10;
              st.combo = 1;
              st.lives -= 1;
              st.floatingTexts.push({
                x: en.x,
                y: en.y - 10,
                text: "-1 ❤️",
                color: "#F87171",
                life: 40,
              });
              setCombo(1);
              setLives(st.lives);
              setFeedback(`Nhầm "${en.word.hanzi}" (${en.word.vietnamese})! -1 ❤️`);
              if (st.lives <= 0) {
                endRoundCheck(st.score);
                return;
              }
            }
            break;
          }
        }
        if (waveCleared) break;
      }

      if (!waveCleared) {
        const targetEnemy = st.enemies.find((e) => e.isTarget);
        if (targetEnemy && targetEnemy.y >= CANVAS_H - 64) {
          targetMissed = true;
          soundService.playError();
          st.shakeFrames = 10;
          st.combo = 1;
          st.lives -= 1;
          setCombo(1);
          setLives(st.lives);
          setFeedback(`Để lọt từ "${targetEnemy.word.hanzi}"! -1 ❤️`);
          if (st.lives <= 0) {
            endRoundCheck(st.score);
            return;
          }
        }
      }

      if (waveCleared || targetMissed) {
        spawnWave(st.wave);
      }

      // Particles & floating texts
      st.particles = st.particles
        .map((p) => ({ ...p, x: p.x + p.vx, y: p.y + p.vy, life: p.life - 1 }))
        .filter((p) => p.life > 0);
      st.floatingTexts = st.floatingTexts
        .map((ft) => ({ ...ft, y: ft.y - 1.1, life: ft.life - 1 }))
        .filter((ft) => ft.life > 0);

      // ========== DRAW ==========
      ctx.save();
      if (st.shakeFrames > 0) {
        st.shakeFrames -= 1;
        ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
      }

      // Deep space nebula background
      const bgGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_H);
      bgGrad.addColorStop(0, "#090D1F");
      bgGrad.addColorStop(0.55, "#111B3D");
      bgGrad.addColorStop(1, "#0B132B");
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Soft nebula glows
      const neb1 = ctx.createRadialGradient(180, 120, 10, 180, 120, 180);
      neb1.addColorStop(0, "rgba(45, 138, 104, 0.18)");
      neb1.addColorStop(1, "rgba(45, 138, 104, 0)");
      ctx.fillStyle = neb1;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      const neb2 = ctx.createRadialGradient(620, 200, 10, 620, 200, 200);
      neb2.addColorStop(0, "rgba(245, 158, 11, 0.14)");
      neb2.addColorStop(1, "rgba(245, 158, 11, 0)");
      ctx.fillStyle = neb2;
      ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

      // Parallax stars
      for (const s of STARS) {
        const sy = (s.y + time * 0.03 * s.speed) % CANVAS_H;
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, sy, s.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      // Danger defense line
      ctx.strokeStyle = "rgba(248, 113, 113, 0.35)";
      ctx.lineWidth = 1.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.moveTo(0, CANVAS_H - 62);
      ctx.lineTo(CANVAS_W, CANVAS_H - 62);
      ctx.stroke();
      ctx.setLineDash([]);

      // Draw Space Chickens ("Gà Hán Tự")
      for (const en of st.enemies) {
        const flap = Math.sin(time * 0.015 + en.phase) * 0.35;
        const bobY = en.y + Math.sin(time * 0.006 + en.phase) * 3;

        ctx.save();
        ctx.translate(en.x, bobY);

        // Animated wings
        ctx.fillStyle = "#FCD34D";
        ctx.strokeStyle = "#D97706";
        ctx.lineWidth = 2;

        ctx.save();
        ctx.translate(-en.radius + 4, -2);
        ctx.rotate(-0.25 + flap);
        ctx.beginPath();
        ctx.ellipse(-6, 0, 13, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        ctx.save();
        ctx.translate(en.radius - 4, -2);
        ctx.rotate(0.25 - flap);
        ctx.beginPath();
        ctx.ellipse(6, 0, 13, 7, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();

        // Chicken feet
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-9, en.radius - 3);
        ctx.lineTo(-11, en.radius + 6);
        ctx.moveTo(9, en.radius - 3);
        ctx.lineTo(11, en.radius + 6);
        ctx.stroke();

        // Red comb on top
        ctx.fillStyle = "#EF4444";
        ctx.beginPath();
        ctx.arc(-6, -en.radius + 2, 5.5, 0, Math.PI * 2);
        ctx.arc(0, -en.radius - 1, 6.5, 0, Math.PI * 2);
        ctx.arc(7, -en.radius + 2, 5, 0, Math.PI * 2);
        ctx.fill();

        // Chicken body gradient
        const bodyGrad = ctx.createRadialGradient(-8, -10, 4, 0, 0, en.radius);
        bodyGrad.addColorStop(0, "#FFFFFF");
        bodyGrad.addColorStop(0.75, "#FEF3C7");
        bodyGrad.addColorStop(1, "#FDE68A");
        ctx.fillStyle = bodyGrad;
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(0, 0, en.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Cute eyes & beak above Hanzi medallion
        ctx.fillStyle = "#1E293B";
        ctx.beginPath();
        ctx.arc(-11, -15, 2.8, 0, Math.PI * 2);
        ctx.arc(11, -15, 2.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#F97316";
        ctx.beginPath();
        ctx.moveTo(-4, -14);
        ctx.lineTo(4, -14);
        ctx.lineTo(0, -9);
        ctx.closePath();
        ctx.fill();

        // Hanzi badge on chest (ultra legible)
        ctx.fillStyle = "#FFFFFF";
        ctx.strokeStyle = "#CBD5E1";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(-24, -4, 48, 28, 10);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = "#0F172A";
        ctx.font = `900 ${en.word.hanzi.length >= 3 ? 14 : 19}px sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(en.word.hanzi, 0, 10);

        ctx.restore();
      }

      // Glowing laser bolts
      for (const b of st.bullets) {
        ctx.shadowColor = "#34D399";
        ctx.shadowBlur = 10;
        ctx.fillStyle = "#6EE7B7";
        ctx.beginPath();
        ctx.roundRect(b.x - 3, b.y - 14, 6, 20, 3);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Explosion particles
      for (const p of st.particles) {
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      // Floating score popups
      for (const ft of st.floatingTexts) {
        ctx.globalAlpha = Math.max(0, ft.life / 40);
        ctx.fillStyle = ft.color;
        ctx.font = "900 16px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(ft.text, ft.x, ft.y);
      }
      ctx.globalAlpha = 1;

      // Player Starfighter
      ctx.save();
      ctx.translate(st.shipX, CANVAS_H - 28);
      ctx.rotate(st.shipTilt);

      // Thruster flame
      const flameH = 12 + Math.sin(time * 0.04) * 4;
      const flameGrad = ctx.createLinearGradient(0, 12, 0, 12 + flameH);
      flameGrad.addColorStop(0, "#FDE047");
      flameGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
      ctx.fillStyle = flameGrad;
      ctx.beginPath();
      ctx.moveTo(-7, 12);
      ctx.lineTo(7, 12);
      ctx.lineTo(0, 12 + flameH);
      ctx.closePath();
      ctx.fill();

      // Side wings
      ctx.fillStyle = "#059669";
      ctx.beginPath();
      ctx.moveTo(0, -16);
      ctx.lineTo(-28, 14);
      ctx.lineTo(-10, 10);
      ctx.lineTo(10, 10);
      ctx.lineTo(28, 14);
      ctx.closePath();
      ctx.fill();

      // Main fuselage
      const shipGrad = ctx.createLinearGradient(0, -24, 0, 14);
      shipGrad.addColorStop(0, "#6EE7B7");
      shipGrad.addColorStop(1, "#10B981");
      ctx.fillStyle = shipGrad;
      ctx.beginPath();
      ctx.moveTo(0, -24);
      ctx.lineTo(-12, 12);
      ctx.lineTo(12, 12);
      ctx.closePath();
      ctx.fill();

      // Glowing cockpit
      ctx.fillStyle = "#E0F2FE";
      ctx.beginPath();
      ctx.ellipse(0, -4, 4.5, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      ctx.restore();

      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [running, bestScore, onNewBest, spawnWave]);

  useEffect(() => {
    const syncViewport = () => {
      setIsPortraitViewport(window.innerHeight > window.innerWidth);
    };
    const handleFullscreenChange = () => {
      if (document.fullscreenElement) {
        wasNativeFullscreenRef.current = true;
      } else if (wasNativeFullscreenRef.current) {
        wasNativeFullscreenRef.current = false;
        setIsLandscapeMode(false);
        try {
          (screen.orientation as { unlock?: () => void })?.unlock?.();
        } catch {
          // ignore
        }
      }
    };
    syncViewport();
    window.addEventListener("resize", syncViewport);
    window.addEventListener("orientationchange", syncViewport);
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => {
      window.removeEventListener("resize", syncViewport);
      window.removeEventListener("orientationchange", syncViewport);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, []);

  const enterLandscapeMode = async () => {
    setIsLandscapeMode(true);
    try {
      if (containerRef.current?.requestFullscreen && !document.fullscreenElement) {
        await containerRef.current.requestFullscreen();
      }
      const orientation = screen.orientation as { lock?: (mode: string) => Promise<void> };
      await orientation?.lock?.("landscape");
    } catch {
      // Fallback CSS 90deg landscape rotation handles iOS Safari and unsupported browsers
    }
  };

  const exitLandscapeMode = async () => {
    setIsLandscapeMode(false);
    wasNativeFullscreenRef.current = false;
    try {
      (screen.orientation as { unlock?: () => void })?.unlock?.();
    } catch {
      // ignore
    }
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // ignore
    }
  };

  const toggleLandscapeMode = () => {
    if (isLandscapeMode) {
      void exitLandscapeMode();
    } else {
      void enterLandscapeMode();
    }
  };

  const rotated90 = isLandscapeMode && isPortraitViewport;

  const getCanvasXFromPointer = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return stateRef.current.shipX;
    const rect = canvas.getBoundingClientRect();
    if (rotated90) {
      return ((e.clientY - rect.top) / rect.height) * CANVAS_W;
    }
    return ((e.clientX - rect.left) / rect.width) * CANVAS_W;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!running || !canvasRef.current) return;
    const x = getCanvasXFromPointer(e);
    stateRef.current.shipX = Math.max(36, Math.min(CANVAS_W - 36, x));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!running || !canvasRef.current) return;
    const x = getCanvasXFromPointer(e);
    const clamped = Math.max(36, Math.min(CANVAS_W - 36, x));
    stateRef.current.shipX = clamped;
    fireBullet(clamped);
  };

  const wrapperClass = isLandscapeMode
    ? rotated90
      ? "fixed top-0 left-full w-[100dvh] h-[100vw] rotate-90 origin-top-left z-[120] bg-slate-950 flex flex-col justify-between overflow-hidden"
      : "fixed inset-0 z-[120] bg-slate-950 flex flex-col justify-between overflow-hidden"
    : "rounded-3xl overflow-hidden border-2 border-slate-800 bg-slate-950 shadow-2xl";

  return (
    <div ref={containerRef} className={wrapperClass}>
      {!running && !gameOver ? (
        <div className="relative p-8 sm:p-12 text-center space-y-6 bg-[radial-gradient(ellipse_at_top,_rgba(45,138,104,0.28),_transparent_65%)]">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-black uppercase tracking-wider">
            <Sparkles size={14} />
            <span>Arcade · Phản xạ Hán Tự</span>
          </div>
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-emerald-400 to-teal-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
            <Crosshair size={40} />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black text-white">Bắn Gà Hán Tự</h2>
            <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
              Nhìn từ khóa tiếng Việt mục tiêu ở radar phía trên, điều khiển phi thuyền và bắn hạ đúng chú gà vũ trụ mang chữ Hán tương ứng!
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-2xl mx-auto text-left text-xs">
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-slate-300">
              <p className="font-bold text-white mb-1">🎯 Bắn đúng từ</p>
              <p>Cộng 20 × Combo điểm (tối đa x5) và phát âm chuẩn.</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-slate-300">
              <p className="font-bold text-white mb-1">❤️ 3 Mạng chiến đấu</p>
              <p>Bắn nhầm chữ hoặc để lọt đáp án sẽ mất 1 tim.</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-slate-300">
              <p className="font-bold text-white mb-1">🕹️ Điều khiển mượt</p>
              <p>Rê chuột / chạm hoặc dùng ← → + Space (có Auto-fire).</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startGame}
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-base shadow-xl shadow-emerald-500/25 transition-all active:scale-95"
            >
              🚀 Xuất kích ngay
            </button>
            <button
              type="button"
              onClick={() => {
                void enterLandscapeMode();
                startGame();
              }}
              className="px-5 py-4 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-bold text-sm inline-flex items-center gap-2 transition-all active:scale-95"
            >
              <RotateCw size={16} className="text-emerald-400" />
              <span>Xoay ngang toàn màn hình</span>
            </button>
          </div>
        </div>
      ) : gameOver ? (
        <div className="p-8 sm:p-12 text-center space-y-6 bg-[radial-gradient(ellipse_at_top,_rgba(245,158,11,0.2),_transparent_65%)] my-auto">
          <div className="text-5xl">🏆</div>
          <h2 className="text-2xl sm:text-3xl font-black text-white">Nhiệm vụ hoàn tất!</h2>
          <div className="flex justify-center gap-4 sm:gap-6">
            <div className="px-6 py-4 rounded-2xl bg-emerald-500/15 border border-emerald-400/30">
              <div className="text-xs font-bold text-emerald-300 uppercase">Điểm đạt được</div>
              <div className="text-3xl font-black text-white mt-1">{score}</div>
            </div>
            <div className="px-6 py-4 rounded-2xl bg-amber-500/15 border border-amber-400/30">
              <div className="text-xs font-bold text-amber-300 uppercase">Đợt vượt qua</div>
              <div className="text-3xl font-black text-white mt-1">{wave}</div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={startGame}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white font-black text-sm inline-flex items-center gap-2 shadow-lg"
            >
              <RotateCcw size={16} />
              <span>Chơi lại</span>
            </button>
            {isLandscapeMode && (
              <button
                type="button"
                onClick={toggleLandscapeMode}
                className="px-5 py-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 font-bold text-sm inline-flex items-center gap-2"
              >
                <Minimize2 size={16} />
                <span>Thoát toàn màn hình</span>
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          className={
            isLandscapeMode
              ? "flex-1 flex flex-col justify-between gap-2 p-2 sm:p-3 min-h-0"
              : "p-3 sm:p-4 space-y-3"
          }
        >
          {/* Arcade HUD */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 bg-slate-900/90 rounded-2xl border border-slate-700/80 ${
              isLandscapeMode ? "px-3 py-1.5" : "px-4 py-3"
            }`}
          >
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <Heart
                    key={i}
                    size={18}
                    className={
                      i < lives
                        ? "fill-rose-500 text-rose-500 drop-shadow-[0_0_6px_rgba(244,63,94,0.6)]"
                        : "text-slate-700"
                    }
                  />
                ))}
              </div>
              <span className="text-xs font-bold text-slate-300 bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-700">
                Wave {wave}
              </span>
            </div>

            {currentTarget && (
              <div className="flex items-center gap-2.5 bg-slate-800 px-4 py-1.5 rounded-2xl border-2 border-emerald-400/70 shadow-[0_0_16px_rgba(52,211,153,0.2)]">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[11px] font-bold uppercase text-slate-300">Mục tiêu:</span>
                <span className="text-base sm:text-lg font-black text-emerald-300">
                  {currentTarget.vietnamese}
                </span>
                {showPinyinHint && (
                  <span className="text-xs font-semibold text-slate-300">
                    ({currentTarget.pinyin})
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => speechService.speak(currentTarget.hanzi, 0.85)}
                  className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                  title="Nghe phát âm từ mục tiêu"
                >
                  <Volume2 size={14} />
                </button>
              </div>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setAutoFire((v) => !v)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border transition-all ${
                  autoFire
                    ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                    : "bg-slate-800 border-slate-700 text-slate-400 hover:text-white"
                }`}
                title="Bật/tắt bắn tự động"
              >
                <Zap size={12} />
                <span>Auto</span>
              </button>
              <button
                type="button"
                onClick={toggleLandscapeMode}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold border bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700 transition-all"
                title={isLandscapeMode ? "Thu nhỏ màn hình" : "Xoay ngang toàn màn hình"}
              >
                {isLandscapeMode ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
                <span className="hidden sm:inline">{isLandscapeMode ? "Thu nhỏ" : "Xoay ngang"}</span>
              </button>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black">
                <Flame size={13} />
                x{combo}
              </span>
              <span className="text-sm font-black text-emerald-300 flex items-center gap-1">
                <Trophy size={15} />
                {score}
              </span>
            </div>
          </div>

          {/* Space Canvas */}
          <div
            className={
              isLandscapeMode
                ? "relative flex-1 min-h-0 flex items-center justify-center rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950"
                : "relative rounded-2xl overflow-hidden border border-slate-700/80 bg-slate-950"
            }
          >
            <canvas
              ref={canvasRef}
              width={CANVAS_W}
              height={CANVAS_H}
              onPointerMove={handlePointerMove}
              onPointerDown={handlePointerDown}
              className={
                isLandscapeMode
                  ? "max-w-full max-h-full w-auto h-full aspect-[16/9] block cursor-crosshair touch-none"
                  : "w-full h-auto block cursor-crosshair touch-none"
              }
            />
          </div>

          <div className="flex items-center justify-between text-xs text-slate-400 px-1">
            <span>{feedback || "Rê chuột / chạm để di chuyển & bắn, hoặc dùng ← → + Space."}</span>
            <span className="font-bold text-amber-300">Kỷ lục: {bestScore}</span>
          </div>
        </div>
      )}
    </div>
  );
};
