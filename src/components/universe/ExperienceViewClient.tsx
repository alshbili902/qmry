"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Compass, Heart } from "lucide-react";
import { ExperienceDefinition } from "@/universe/types";
import { ENGINE_ARABIC_LABELS } from "@/universe/content-banks";
import { CINEMATIC_EASE } from "@/config/motion";
import { useUniverseState } from "@/context/universe-state-context";
import { UniverseTopNav } from "@/components/universe/UniverseTopNav";
import { ExperienceEngineRouter } from "@/components/universe/ExperienceEngineRouter";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { qamariAudio, ScoreMovementId } from "@/lib/audio-engine";
import { toArabicDigits } from "@/lib/format-ar";

interface ExperienceViewClientProps {
  experience: ExperienceDefinition;
}

export function ExperienceViewClient({
  experience,
}: ExperienceViewClientProps) {
  const { recordVisit, toggleFavorite, isFavorite } = useUniverseState();
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    recordVisit(experience.id);

    const slug = experience.worldSlug;
    let mov: ScoreMovementId = "moon";
    if (slug === "main-universe" || slug === "cosmic-sky") mov = "awakening";
    else if (slug === "moonlit-nights") mov = "moon";
    else if (slug === "love-stories" || slug === "fantasy-worlds") mov = "story";
    else if (
      slug === "romantic-letters" ||
      slug === "secret-box" ||
      slug === "poetry-for-qamari" ||
      slug === "future-letters" ||
      slug === "thousand-reasons"
    )
      mov = "letters";
    else if (slug === "dream-garden" || slug === "our-wishes") mov = "garden";
    else if (slug === "memory-world" || slug === "unforgettable-moments")
      mov = "memories";
    else if (
      slug === "eternal-finale" ||
      slug === "qamari-surprises" ||
      slug === "surprise-galaxy"
    )
      mov = "finale";

    qamariAudio.setMovement(mov);
  }, [experience.id, experience.worldSlug, recordVisit]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const fav = isFavorite(experience.id);
  const { theme, content, navigation } = experience;

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden bg-void text-ivory">
      {/* World-Specific Atmospheric Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ background: theme.backdropGradient }}
      />

      {/* Subtle Veiled World Artwork Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.14]"
      >
        <img
          src={experience.backgroundAsset}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050712]/80 via-[#050712]/55 to-[#050712]" />
      </div>

      <UniverseTopNav currentExperienceId={experience.id} />

      <main className="relative z-10 mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-5xl flex-col justify-between px-4 pt-8 pb-16 sm:px-8">
        {/* Breadcrumbs & Meta Row */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline pb-4">
          <nav
            aria-label="مسار التنقل"
            className="flex flex-wrap items-center gap-2 text-xs text-slate-quiet"
          >
            <Link href="/" className="hover:text-ivory">
              إلى قمري
            </Link>
            <span>/</span>
            <Link href="/universe" className="hover:text-ivory">
              الكون
            </Link>
            <span>/</span>
            <Link href={navigation.worldRoute} className="hover:text-ivory">
              {experience.worldNameAr}
            </Link>
            <span>/</span>
            <span style={{ color: theme.accent }}>{experience.titleAr}</span>
          </nav>

          <div className="flex items-center gap-2">
            <span
              className="tabular-nums rounded-lg border px-2.5 py-1 text-xs"
              style={{
                borderColor: theme.border,
                color: theme.accentSoft,
                backgroundColor: theme.surface,
              }}
            >
              {toArabicDigits(experience.globalNumber)} / ١٠٠٠
            </span>

            <button
              type="button"
              onClick={() => toggleFavorite(experience.id)}
              aria-label={fav ? "إزالة من المفضلة" : "حفظ في المفضلة"}
              aria-pressed={fav}
              className="surface-nocturne inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 text-xs text-mist transition-[border-color,color,transform] hover:border-champagne/45 hover:text-ivory active:scale-[0.98]"
            >
              <Heart
                className={`h-4 w-4 ${
                  fav ? "fill-rose-velvet text-rose-velvet" : ""
                }`}
                strokeWidth={1.6}
              />
              <span>{fav ? "محفوظة" : "مفضلة"}</span>
            </button>

            <ShareTriggerButton
              payload={{
                shareId: `exp-${experience.id}`,
                sourceScene: experience.engine,
                worldSlug: experience.worldSlug,
                experienceId: experience.id,
                eyebrow: content.eyebrow,
                title: experience.titleAr,
                body: `${content.subline}\n\n${content.paragraphs.join("\n")}`,
                closing: content.closingWhisper,
                imageSrc:
                  experience.engine === "memory-frame"
                    ? experience.backgroundAsset
                    : undefined,
                sourceRoute: experience.route,
              }}
            />
          </div>
        </div>

        {/* Main Experience Stage */}
        <motion.div
          key={experience.id}
          initial={{ opacity: 0, y: reducedMotion ? 0 : 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: CINEMATIC_EASE }}
          className="my-8 space-y-8"
        >
          {/* Title & Poetic Intro */}
          <div className="max-w-3xl space-y-3 text-start">
            <div className="flex flex-wrap items-center gap-2.5 text-xs">
              <span style={{ color: theme.accent }}>{content.eyebrow}</span>
              <span className="text-slate-quiet">·</span>
              <span className="text-slate-quiet">
                {ENGINE_ARABIC_LABELS[experience.engine]}
              </span>
            </div>

            <h1 className="font-poetic text-3xl text-ivory sm:text-5xl">
              {content.headline}
            </h1>

            <p className="font-poetic text-xl text-mist sm:text-2xl">
              {content.subline}
            </p>
          </div>

          {/* Dynamically Loaded Interactive Engine */}
          <ExperienceEngineRouter
            experience={experience}
            reducedMotion={reducedMotion}
          />
        </motion.div>

        {/* Continuous Navigation Footer — Zero Dead Ends */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-6">
          {navigation.prevId ? (
            <Link
              href={`/experience/${navigation.prevId}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/75 px-4 text-sm text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
              <span>التجربة السابقة</span>
            </Link>
          ) : (
            <Link
              href={navigation.worldRoute}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/75 px-4 text-sm text-mist hover:text-ivory"
            >
              <Compass className="h-4 w-4" strokeWidth={1.6} />
              <span>بوابة العالم</span>
            </Link>
          )}

          <div className="flex items-center gap-2">
            <Link
              href={navigation.worldRoute}
              className="inline-flex min-h-11 items-center rounded-xl border border-hairline px-3.5 text-xs text-mist hover:border-champagne/40 hover:text-ivory"
            >
              {experience.worldNameAr}
            </Link>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-xl border border-hairline px-3.5 text-xs text-mist hover:border-champagne/40 hover:text-ivory"
            >
              الفيلم الرئيسي
            </Link>
          </div>

          {navigation.nextId ? (
            <Link
              href={`/experience/${navigation.nextId}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-5 text-sm font-medium text-void transition-colors hover:bg-champagne-soft"
            >
              <span>التجربة التالية</span>
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          ) : (
            <Link
              href="/universe"
              className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-5 text-sm font-medium text-void transition-colors hover:bg-champagne-soft"
            >
              <span>العودة إلى دليل الكون</span>
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          )}
        </footer>
      </main>
    </div>
  );
}
