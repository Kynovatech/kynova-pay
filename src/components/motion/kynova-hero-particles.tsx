"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef } from "react";
import { buildKParticlePoints } from "@/components/brand/k-geometry";
import { KynovaMark } from "@/components/brand/kynova-mark";

interface AmbientSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
}

/**
 * Futuristic Kynova hero particle composition on HTML5 Canvas.
 * Gathers flowing purple & gold particles into the approved stylized K,
 * illuminates it, disperses into light trails, and reconstructs smoothly.
 */
export function KynovaHeroParticles() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const kPoints = useMemo(() => buildKParticlePoints(18), []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    let isVisible = true;
    const startTime = performance.now();

    const sparks: AmbientSpark[] = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.04 + (i % 5) * 0.015)) / 60,
      vy: (((i % 3) - 1) * 0.03) / 60,
      size: 1.4 + (i % 3) * 0.8,
      color: i % 3 === 0 ? "#FDE047" : "#A855F7",
      alpha: 0.25 + (i % 4) * 0.14,
    }));

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const CYCLE_MS = 6400;

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (!isVisible) return;

      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;

      // Subtle trail fade instead of hard clear for futuristic light trails
      ctx.fillStyle = "rgba(11, 7, 25, 0.26)";
      ctx.fillRect(0, 0, width, height);

      const elapsed = (now - startTime) % CYCLE_MS;
      const progress = elapsed / CYCLE_MS;

      // Phases:
      // 0.00 - 0.28: Gather into K
      // 0.28 - 0.52: Illuminated K hold with subtle ambient shimmer
      // 0.52 - 0.78: Break apart & disperse with light trails
      // 0.78 - 1.00: Flow back to center & reconstruct
      let scatter = 0;
      let glowStrength = 0.35;

      if (progress < 0.28) {
        scatter = 1 - easeInOutCubic(progress / 0.28);
        glowStrength = 0.25 + 0.55 * (1 - scatter);
      } else if (progress < 0.52) {
        scatter = 0;
        glowStrength = 0.8 + Math.sin(((progress - 0.28) / 0.24) * Math.PI) * 0.2;
      } else if (progress < 0.78) {
        scatter = easeInOutCubic((progress - 0.52) / 0.26);
        glowStrength = 0.85 - scatter * 0.55;
      } else {
        scatter = 1 - easeInOutCubic((progress - 0.78) / 0.22);
        glowStrength = 0.3 + (1 - scatter) * 0.5;
      }

      // Ambient background sparks
      for (const s of sparks) {
        s.x = (s.x + s.vx + 1) % 1;
        s.y = (s.y + s.vy + 1) % 1;
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x * width, s.y * height, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      const scale = Math.min(width, height) / 132;
      const offsetX = (width - 120 * scale) / 2;
      const offsetY = (height - 120 * scale) / 2;

      // Center radial illumination
      const cx = width / 2;
      const cy = height / 2;
      const grad = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.min(width, height) * 0.44);
      grad.addColorStop(0, `rgba(147, 51, 234, ${0.28 * glowStrength})`);
      grad.addColorStop(0.55, `rgba(234, 179, 8, ${0.1 * glowStrength})`);
      grad.addColorStop(1, "rgba(11, 7, 25, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(width, height) * 0.46, 0, Math.PI * 2);
      ctx.fill();

      // Draw K particles
      for (const p of kPoints) {
        const swirlAngle = scatter * 0.45;
        const rawDx = p.dx * 1.45 * scatter;
        const rawDy = p.dy * 1.45 * scatter;
        const rx = rawDx * Math.cos(swirlAngle) - rawDy * Math.sin(swirlAngle);
        const ry = rawDx * Math.sin(swirlAngle) + rawDy * Math.cos(swirlAngle);

        const px = offsetX + (p.x + rx) * scale;
        const py = offsetY + (p.y + ry) * scale;
        const pSize = Math.max(1.8, p.size * scale * (0.45 - scatter * 0.08));

        ctx.globalAlpha = 0.92 - scatter * 0.18;
        ctx.fillStyle = p.color;
        ctx.save();
        ctx.translate(px, py);
        ctx.rotate((p.rot * scatter * Math.PI) / 180);
        ctx.beginPath();
        ctx.roundRect(-pSize / 2, -pSize / 2, pSize, pSize, pSize * 0.25);
        ctx.fill();
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
    };
  }, [kPoints, prefersReducedMotion]);

  return (
    <div className="relative flex aspect-square w-full max-w-[360px] mx-auto items-center justify-center overflow-hidden rounded-3xl border border-purple-400/25 bg-[#0B0719] shadow-[0_24px_64px_rgba(76,29,149,0.45)] sm:max-w-[420px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-brand-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-600/25 blur-3xl"
      />

      {prefersReducedMotion ? (
        <div className="flex flex-col items-center gap-3 p-8">
          <KynovaMark mode="idle" pixelSize={140} />
          <span className="text-xs font-semibold tracking-widest text-brand-gold uppercase">
            Kynova Pay
          </span>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          aria-label="Animated Kynova Pay K particle composition"
          className="h-full w-full"
        />
      )}

      <div className="pointer-events-none absolute right-4 bottom-4 left-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-[11px] text-slate-200 backdrop-blur-sm">
        <span className="font-semibold text-white">Kynova Core</span>
        <span className="font-mono text-brand-gold">NGN • Ledger • Campus</span>
      </div>
    </div>
  );
}
