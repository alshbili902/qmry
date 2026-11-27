"use client";

import React, { useEffect, useRef } from "react";
import { SceneId } from "@/config/qamari-content";

interface CosmicBackdropProps {
  sceneId: SceneId;
  reducedMotion: boolean;
}

interface Star {
  x: number;
  y: number;
  r: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  tint: "ivory" | "gold" | "rose";
}

interface FloatingMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  rot: number;
  vrot: number;
  kind: "dust" | "petal" | "firefly";
}

/**
 * Lightweight, single-canvas cosmic atmosphere layer.
 * Adapts particle flavor subtly per scene (stars, golden dust, floating petals, fireflies)
 * while pausing cleanly when hidden or when prefers-reduced-motion is enabled.
 */
export function CosmicBackdrop({
  sceneId,
  reducedMotion,
}: CosmicBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sceneRef = useRef<SceneId>(sceneId);
  const pointerRef = useRef({ x: 0, y: 0, tx: 0, ty: 0 });

  useEffect(() => {
    sceneRef.current = sceneId;
  }, [sceneId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let running = true;

    const stars: Star[] = [];
    const motes: FloatingMote[] = [];

    const seedParticles = () => {
      stars.length = 0;
      motes.length = 0;
      const isCompact = width < 768;
      const starCount = isCompact ? 55 : 105;
      const moteCount = isCompact ? 14 : 26;

      for (let i = 0; i < starCount; i++) {
        const roll = Math.random();
        stars.push({
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() * 1.35 + 0.35,
          baseAlpha: Math.random() * 0.55 + 0.18,
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.008 + 0.003,
          tint: roll > 0.84 ? "gold" : roll > 0.78 ? "rose" : "ivory",
        });
      }

      for (let i = 0; i < moteCount; i++) {
        motes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(Math.random() * 0.28 + 0.08),
          size: Math.random() * 3.4 + 1.6,
          alpha: Math.random() * 0.38 + 0.12,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 0.015,
          kind: i % 3 === 0 ? "petal" : i % 2 === 0 ? "firefly" : "dust",
        });
      }
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const drawStaticFrame = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      // Gentle pointer interpolation for subtle parallax depth
      pointerRef.current.x += (pointerRef.current.tx - pointerRef.current.x) * 0.04;
      pointerRef.current.y += (pointerRef.current.ty - pointerRef.current.y) * 0.04;

      const ox = reducedMotion ? 0 : pointerRef.current.x * 12;
      const oy = reducedMotion ? 0 : pointerRef.current.y * 8;
      const activeScene = sceneRef.current;

      // Render stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const twinkle = reducedMotion
          ? 1
          : 0.65 + 0.35 * Math.sin(time * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;
        const px = (s.x + ox * (s.r * 0.45) + width) % width;
        const py = (s.y + oy * (s.r * 0.45) + height) % height;

        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        if (s.tint === "gold") {
          ctx.fillStyle = `rgba(223, 193, 138, ${alpha})`;
        } else if (s.tint === "rose") {
          ctx.fillStyle = `rgba(212, 138, 155, ${alpha * 0.85})`;
        } else {
          ctx.fillStyle = `rgba(245, 239, 230, ${alpha})`;
        }
        ctx.fill();
      }

      // Render scene-sensitive ambient particles (petals in garden/gift, fireflies in garden, golden motes elsewhere)
      const showPetals = activeScene === "garden" || activeScene === "gift";
      const showFireflies = activeScene === "garden";

      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        if (!reducedMotion) {
          m.x += m.vx + Math.sin(time * 0.0008 + i) * 0.14;
          m.y += showPetals && m.kind === "petal" ? Math.abs(m.vy) * 1.15 : m.vy;
          m.rot += m.vrot;

          if (m.y < -20) m.y = height + 20;
          if (m.y > height + 20) m.y = -20;
          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
        }

        if (m.kind === "petal" && showPetals) {
          ctx.save();
          ctx.translate(m.x, m.y);
          ctx.rotate(m.rot);
          ctx.beginPath();
          ctx.ellipse(0, 0, m.size * 1.45, m.size * 0.72, 0, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(212, 138, 155, ${m.alpha * 0.78})`;
          ctx.fill();
          ctx.restore();
        } else if (m.kind === "firefly" && showFireflies) {
          const pulse = reducedMotion
            ? 0.7
            : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(time * 0.003 + i * 1.7));
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size * 0.65, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(235, 215, 176, ${m.alpha * pulse * 1.3})`;
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.size * 0.42, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(223, 193, 138, ${m.alpha * 0.45})`;
          ctx.fill();
        }
      }
    };

    resize();

    if (reducedMotion) {
      drawStaticFrame(0);
      window.addEventListener("resize", resize);
      return () => {
        window.removeEventListener("resize", resize);
      };
    }

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current.tx = (e.clientX / Math.max(width, 1) - 0.5) * 2;
      pointerRef.current.ty = (e.clientY / Math.max(height, 1) - 0.5) * 2;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        running = false;
        window.cancelAnimationFrame(rafId);
      } else if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const loop = (now: number) => {
      if (!running) return;
      drawStaticFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };

    rafId = window.requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      running = false;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 h-full w-full"
    />
  );
}
