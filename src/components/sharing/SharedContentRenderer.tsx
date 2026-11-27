"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Compass, Share2 } from "lucide-react";
import { SharePayload } from "@/lib/sharing/types";
import { resolveShareDesign } from "@/lib/sharing/SceneAwareTemplateEngine";
import { useShare } from "@/context/share-context";
import { ShareArtCanvas } from "@/components/sharing/ShareArtCanvas";
import { UniverseTopNav } from "@/components/universe/UniverseTopNav";

interface SharedContentRendererProps {
  payload: SharePayload;
}

export function SharedContentRenderer({ payload }: SharedContentRendererProps) {
  const { openShare } = useShare();
  const design = useMemo(() => resolveShareDesign(payload), [payload]);

  return (
    <div
      className="relative min-h-dvh w-full overflow-x-hidden bg-void text-ivory"
      style={{ background: design.template.backgroundCss }}
    >
      <UniverseTopNav />

      <main className="mx-auto flex min-h-[calc(100dvh-68px)] w-full max-w-5xl flex-col items-center justify-center px-4 py-12 sm:px-8">
        <div className="mb-8 text-center">
          <span
            className="text-xs font-medium"
            style={{ color: design.template.accentColor }}
          >
            لحظة مُشاركة من عالم قمري · {design.categoryLabelAr}
          </span>
        </div>

        {/* Full Artistic Presentation (responsive scaling so 540px artwork never clips on mobile) */}
        <div className="w-full max-w-[540px] overflow-hidden rounded-2xl border border-hairline shadow-2xl">
          <div className="flex justify-center overflow-hidden">
            <div
              className="origin-top scale-[0.62] sm:scale-100 sm:!mb-0"
              style={{
                width: `${design.template.exportWidth}px`,
                marginBottom: `calc(-${Math.round(design.computedMinHeight * 0.38)}px)`,
              }}
            >
              <ShareArtCanvas payload={payload} design={design} />
            </div>
          </div>
        </div>

        {/* Actions: Share Again + Enter QAMARI Experience */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => openShare(payload)}
            className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-6 text-sm font-medium text-void transition-colors hover:bg-champagne-soft"
          >
            <Share2 className="h-4 w-4" strokeWidth={1.7} />
            <span>حفظ أو مشاركة هذه اللحظة</span>
          </button>

          {payload.sourceRoute && payload.sourceRoute !== "/" && (
            <Link
              href={payload.sourceRoute}
              className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline-gold bg-indigo-night/80 px-5 text-sm text-ivory transition-colors hover:border-champagne"
            >
              <span>افتحي المشهد التفاعلي</span>
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </Link>
          )}

          <Link
            href="/"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/65 px-5 text-sm text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
          >
            <span>ابدئي تجربة «إلى قمري»</span>
          </Link>

          <Link
            href="/universe"
            className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/65 px-5 text-sm text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
          >
            <Compass className="h-4 w-4 text-champagne" strokeWidth={1.6} />
            <span>أطلس الألف تجربة</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
