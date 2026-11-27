"use client";

import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { BespokePageData } from "@/config/qamari-pages-100";
import { useExperience } from "@/context/experience-context";
import { toArabicChapterNumber } from "@/lib/format-ar";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

export interface StageRendererProps {
  page: BespokePageData;
  reducedMotion: boolean;
}

interface StageShellProps {
  page: BespokePageData;
  conceptTag: string;
  backdropCss: string;
  accentColor: string;
  children: React.ReactNode;
}

/**
 * Lightweight, non-intrusive stage wrapper for Stages 8–99.
 * Provides consistent RTL navigation, sharing integration, and unique per-stage
 * atmospheric backdrops while leaving 100% creative freedom for each stage's layout & mechanic.
 */
export function StageShell({
  page,
  conceptTag,
  backdropCss,
  accentColor,
  children,
}: StageShellProps) {
  const { nextScene, prevScene } = useExperience();
  const pageArabicNum = toArabicChapterNumber(page.pageNumber - 1);
  const isPenultimate = page.pageNumber === 99;

  return (
    <section
      aria-label={`${page.pageNumber} — ${page.title}`}
      className="relative flex min-h-dvh w-full flex-col justify-between overflow-hidden bg-void px-4 pt-24 pb-[max(4.5rem,env(safe-area-inset-bottom))] sm:px-10 lg:px-16"
    >
      {/* Stage-Specific Atmospheric Environment */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{ background: backdropCss }}
      />

      {/* Quiet Top Stage Identity Strip */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 border-b border-hairline pb-3.5">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="tabular-nums text-sm font-medium"
            style={{ color: accentColor }}
          >
            {pageArabicNum}
          </span>
          <span aria-hidden="true" className="h-3.5 w-[1px] bg-hairline" />
          <span className="truncate text-xs text-mist">{page.eyebrow}</span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ShareTriggerButton
            compact
            payload={{
              shareId: `page-${page.pageNumber}`,
              sourceScene: page.style,
              eyebrow: page.eyebrow,
              title: page.title,
              body: `${page.mainLine}\n${page.secondLine}`,
              closing: page.whisper,
              sourceRoute: "/",
            }}
          />
          <span
            className="surface-nocturne hidden rounded-lg px-2.5 py-1 text-xs sm:inline-block"
            style={{ color: accentColor }}
          >
            {conceptTag}
          </span>
        </div>
      </div>

      {/* Bespoke Stage Canvas */}
      <div className="relative z-20 mx-auto my-6 flex w-full max-w-6xl flex-1 flex-col justify-center">
        {children}
      </div>

      {/* Bottom Stage Progression */}
      <div className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-3 border-t border-hairline pt-4">
        <button
          type="button"
          onClick={prevScene}
          className="surface-nocturne inline-flex min-h-11 items-center gap-2 rounded-xl px-4 text-xs text-mist transition-[border-color,color,transform] hover:border-champagne/45 hover:text-ivory active:scale-[0.98] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <span className="tabular-nums text-xs text-slate-quiet">
          {pageArabicNum} / ١٠٠
        </span>

        <button
          type="button"
          onClick={nextScene}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-5 text-xs font-medium text-void transition-[background-color,transform] hover:bg-champagne-soft active:scale-[0.98] sm:px-6 sm:text-sm"
        >
          <span>{isPenultimate ? "افتحي الصفحة المئة" : "المرحلة التالية"}</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
        </button>
      </div>
    </section>
  );
}
