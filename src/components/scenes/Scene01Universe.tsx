"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Volume2 } from "lucide-react";
import { qamariConfig } from "@/config/qamari-content";
import { useExperience } from "@/context/experience-context";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { TypewriterText } from "@/components/ui/TypewriterText";
import { LunarCrest } from "@/components/ui/LunarCrest";

/**
 * SCENE 01 — THE BIRTH OF A UNIVERSE
 * Choreographed GSAP awakening:
 * 1. Begins in near darkness (#050712)
 * 2. Cosmic nebula & distant moon artwork emerges softly in upper-left third
 * 3. Arabic lines appear organically in the calm dark right/center canvas
 * 4. Primary CTA starts the soundtrack and launches the journey
 */
export function Scene01Universe() {
  const { beginJourney, prefersReducedMotion } = useExperience();
  const content = qamariConfig.scene01Universe;

  const containerRef = useRef<HTMLElement | null>(null);
  const backdropRef = useRef<HTMLDivElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const ctaWrapRef = useRef<HTMLDivElement | null>(null);

  const [step, setStep] = useState(prefersReducedMotion ? 3 : 0);
  const [isLaunching, setIsLaunching] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStep(3);
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // Stage 1: Darkness -> cosmic nebula & distant moon slowly awaken
      tl.fromTo(
        backdropRef.current,
        { opacity: 0.06, scale: 1.08 },
        { opacity: 0.92, scale: 1, duration: 2.6, ease: "power2.out" }
      )
        .fromTo(
          emblemRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.9, ease: "power2.out" },
          "-=1.6"
        )
        .call(() => setStep(1), undefined, "-=1.0");
    }, containerRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (step >= 3 && ctaWrapRef.current && !prefersReducedMotion) {
      gsap.fromTo(
        ctaWrapRef.current,
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" }
      );
    }
  }, [step, prefersReducedMotion]);

  const handleStart = async () => {
    if (isLaunching) return;
    setIsLaunching(true);
    await beginJourney();
  };

  return (
    <section
      ref={containerRef}
      aria-label={qamariConfig.scenes[0].title}
      className="relative flex min-h-dvh w-full items-center overflow-hidden bg-void px-6 pt-24 pb-16 sm:px-12 lg:px-20"
    >
      {/* Bespoke Cosmic Awakening Painting */}
      <div
        ref={backdropRef}
        className="pointer-events-none absolute inset-0 z-0 opacity-90 will-change-transform"
      >
        <Image
          src={content.backgroundImage}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-left md:object-center"
        />
        {/* Gentle dark atmospheric veil on the right side (RTL reading space) & bottom edge */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-l from-[#050712]/90 via-[#050712]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#050712] via-transparent to-[#050712]/50"
        />
      </div>

      {/* Main RTL Editorial Composition (anchored right on calm cosmic canvas) */}
      <div className="relative z-20 mx-auto w-full max-w-6xl">
        <div className="max-w-2xl space-y-8 text-start">
          {/* Quiet Signature Header */}
          <div
            ref={emblemRef}
            className="inline-flex items-center gap-3 text-champagne"
          >
            <LunarCrest className="h-5 w-5" />
            <span className="text-sm font-medium text-champagne">
              {content.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-[1px] w-10 bg-champagne/35"
            />
          </div>

          {/* Cinematic Poetic Lines */}
          <div className="min-h-[168px] space-y-5 sm:min-h-[196px]">
            {step >= 1 && (
              <p className="font-poetic text-2xl font-normal text-mist sm:text-3xl lg:text-4xl">
                <TypewriterText
                  text={content.lineOne}
                  speedMs={qamariConfig.timing.typewriterCharMs}
                  reducedMotion={prefersReducedMotion}
                  onComplete={() => {
                    window.setTimeout(() => setStep((s) => Math.max(s, 2)), 520);
                  }}
                />
              </p>
            )}

            {step >= 2 && (
              <h1 className="font-poetic text-3xl font-normal text-ivory sm:text-4xl lg:text-5xl">
                <TypewriterText
                  text={content.lineTwo}
                  speedMs={qamariConfig.timing.typewriterCharMs}
                  reducedMotion={prefersReducedMotion}
                  onComplete={() => {
                    window.setTimeout(() => setStep((s) => Math.max(s, 3)), 650);
                  }}
                />
              </h1>
            )}

            {step >= 3 && (
              <p className="font-poetic pt-2 text-2xl font-normal text-champagne sm:text-3xl lg:text-4xl">
                <TypewriterText
                  text={content.lineThree}
                  speedMs={qamariConfig.timing.typewriterCharMs + 6}
                  reducedMotion={prefersReducedMotion}
                />
              </p>
            )}
          </div>

          {/* Primary Action & Quiet Audio Notice */}
          <div
            ref={ctaWrapRef}
            className={`flex flex-col items-start gap-4 pt-4 transition-opacity duration-500 ${
              step >= 3 ? "opacity-100" : "pointer-events-none opacity-0"
            }`}
          >
            <div className="flex flex-wrap items-center gap-4">
              <CinematicButton
                variant="primary"
                withArrow
                disabled={isLaunching}
                onClick={() => void handleStart()}
              >
                {content.ctaLabel}
              </CinematicButton>
            </div>

            <div className="flex items-center gap-2 text-xs text-slate-quiet">
              <Volume2 className="h-3.5 w-3.5 text-champagne/75" strokeWidth={1.5} />
              <span>{content.audioHint}</span>
            </div>
          </div>

          {/* Skip reveal for visitors who prefer immediate access */}
          {step < 3 && !prefersReducedMotion && (
            <button
              type="button"
              onClick={() => setStep(3)}
              className="mt-2 inline-flex min-h-11 items-center text-xs text-slate-quiet transition-colors hover:text-ivory"
            >
              {qamariConfig.ui.skipRevealLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
