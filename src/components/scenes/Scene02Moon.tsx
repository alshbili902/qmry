"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { qamariConfig } from "@/config/qamari-content";
import { CINEMATIC_EASE, poeticLineVariants } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

/**
 * SCENE 02 — THE MOON
 * Large realistic luminous full moon anchored on the left horizon over mirror-dark water,
 * leaving calm indigo negative space on the right (RTL start) for poetic dialogue.
 * Includes subtle pointer-driven depth movement (disabled under reduced-motion).
 */
export function Scene02Moon() {
  const { nextScene, prefersReducedMotion } = useExperience();
  const content = qamariConfig.scene02Moon;

  const [stage, setStage] = useState(prefersReducedMotion ? 3 : 1);
  const artRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStage(3);
      return;
    }

    const t1 = window.setTimeout(() => setStage(2), 1850);
    const t2 = window.setTimeout(() => setStage(3), 3600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [prefersReducedMotion]);

  // Subtle GPU-composited pointer parallax for desktop depth
  useEffect(() => {
    if (prefersReducedMotion) return;
    let rafId = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;

    const onMove = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * -14;
      ty = (e.clientY / window.innerHeight - 0.5) * -10;
      window.cancelAnimationFrame(rafId);
      if (!document.hidden && (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    let active = true;

    const tick = () => {
      if (!active) return;
      cx += (tx - cx) * 0.045;
      cy += (ty - cy) * 0.045;
      if (artRef.current) {
        artRef.current.style.transform = `translate3d(${cx}px, ${cy}px, 0) scale(1.04)`;
      }
      if (!document.hidden && (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05)) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        active = false;
        window.cancelAnimationFrame(rafId);
      } else if (!active) {
        active = true;
        if (!document.hidden && (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05)) {
        rafId = window.requestAnimationFrame(tick);
      }
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    rafId = window.requestAnimationFrame(tick);
    return () => {
      active = false;
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVisibility);
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label={qamariConfig.scenes[1].title}
      className="relative flex min-h-dvh w-full items-center overflow-hidden bg-void px-6 pt-24 pb-20 sm:px-12 lg:px-20"
    >
      {/* Bespoke Luminous Full Moon Artwork */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <div
          ref={artRef}
          className="relative h-full w-full scale-[1.04] will-change-transform"
        >
          <Image
            src={content.backgroundImage}
            alt="قمر مكتمل مضيء تحيط به سحب ليلية هادئة وينعكس نوره على صفحة البحر"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[30%_42%] md:object-center"
          />
        </div>

        {/* Calm midnight reading gradient on the right side (RTL start) & bottom */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#050712]/92 via-[#050712]/62 to-[#050712]/10"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050712]/90 via-transparent to-[#050712]/55"
        />
      </div>

      {/* Poetic Dialogue Positioned on Calm Space */}
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <div className="max-w-xl space-y-7 text-start">
          <motion.p
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className="text-xs font-medium text-champagne"
          >
            {content.eyebrow}
          </motion.p>

          <motion.h2
            custom={prefersReducedMotion}
            initial="hidden"
            animate="visible"
            variants={poeticLineVariants}
            className="font-poetic text-3xl font-normal text-ivory sm:text-4xl lg:text-5xl"
          >
            {content.question}
          </motion.h2>

          <div className="min-h-[120px] space-y-4 border-s border-hairline-gold ps-5">
            {stage >= 2 && (
              <motion.p
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: CINEMATIC_EASE }}
                className="font-narrative text-lg text-mist sm:text-xl"
              >
                {content.answerLineOne}
              </motion.p>
            )}

            {stage >= 3 && (
              <motion.p
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.0, ease: CINEMATIC_EASE }}
                className="font-poetic text-3xl font-normal text-champagne sm:text-4xl"
              >
                {content.answerLineTwo}
              </motion.p>
            )}
          </div>

          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
            animate={{
              opacity: stage >= 3 ? 1 : 0,
              y: stage >= 3 ? 0 : 10,
            }}
            transition={{ duration: 0.7, ease: CINEMATIC_EASE }}
            className={`flex flex-wrap items-center gap-3 pt-2 ${stage >= 3 ? "" : "pointer-events-none"}`}
          >
            <CinematicButton variant="primary" withArrow onClick={nextScene}>
              {content.ctaLabel}
            </CinematicButton>
            <ShareTriggerButton
              payload={{
                shareId: "scene-moon",
                category: "cosmic",
                sourceScene: "moon",
                eyebrow: content.eyebrow,
                title: content.question,
                body: `${content.answerLineOne}\n${content.answerLineTwo}`,
                closing: "إلى قمري",
                sourceRoute: "/",
              }}
            />
          </motion.div>

          {stage < 3 && !prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setStage(3)}
              className="inline-flex min-h-11 items-center text-xs text-slate-quiet transition-colors hover:text-ivory"
            >
              {qamariConfig.ui.skipRevealLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
