"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass, Flower2 } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { toArabicDigits } from "@/lib/format-ar";

interface BloomNode {
  id: number;
  x: number;
  y: number;
  line: string;
}

/**
 * STAGE 04 — NIGHT JASMINE BOTANICAL GARDEN
 * Deep pine-emerald interactive botanical field where tapping anywhere plants
 * glowing ivory jasmine blossoms and awakens whispered lines.
 */
export function Stage04JasmineGarden({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [blooms, setBlooms] = useState<BloomNode[]>([]);

  const plantAt = (x: number, y: number) => {
    setBlooms((prev) => {
      if (prev.length >= stage.content.bodyLines.length) return prev;
      const idx = prev.length;
      qamariAudio.playNote(440 + idx * 55);
      return [
        ...prev,
        { id: idx, x, y, line: stage.content.bodyLines[idx] },
      ];
    });
  };

  const handleFieldClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(10, Math.min(90, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(14, Math.min(84, ((e.clientY - rect.top) / rect.height) * 100));
    plantAt(x, y);
  };

  const handleAccessiblePlant = () => {
    const presetX = [22, 74, 48, 28, 68][blooms.length] ?? 50;
    const presetY = [32, 36, 54, 70, 68][blooms.length] ?? 50;
    plantAt(presetX, presetY);
  };

  const latestLine =
    blooms.length > 0 ? blooms[blooms.length - 1].line : null;

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#071712] px-5 pt-24 pb-12 text-[#eff5ef] sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between gap-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2 text-start">
            <span className="text-xs font-medium text-[#c8e0b8]">
              {stage.content.eyebrow}
            </span>
            <h2 className="font-poetic text-3xl text-[#eff5ef] sm:text-4xl">
              {stage.content.headline}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAccessiblePlant}
              disabled={blooms.length >= stage.content.bodyLines.length}
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c8e0b8]/35 bg-[#0e261e] px-4 text-xs text-[#eff5ef] hover:border-[#c8e0b8] disabled:opacity-45"
            >
              <Flower2 className="h-4 w-4 text-[#c8e0b8]" strokeWidth={1.6} />
              <span>
                ازرعي زهرة ({toArabicDigits(blooms.length)} /{" "}
                {toArabicDigits(stage.content.bodyLines.length)})
              </span>
            </button>
            <ShareTriggerButton
              compact
              payload={{
                shareId: stage.id,
                category: stage.shareCategory,
                sourceScene: stage.worldId,
                eyebrow: stage.content.eyebrow,
                title: stage.titleAr,
                body: stage.content.bodyLines.join("\n"),
                closing: stage.content.whisper,
                sourceRoute: "/v2",
              }}
            />
          </div>
        </div>

        {/* Full-Width Interactive Botanical Planting Field */}
        <div
          onClick={handleFieldClick}
          role="region"
          aria-label="ساحة زراعة أزهار الياسمين"
          className="relative min-h-[320px] w-full flex-1 cursor-crosshair overflow-hidden rounded-2xl border border-[#c8e0b8]/22 bg-[radial-gradient(ellipse_at_50%_100%,#123528_0%,#071712_75%)]"
        >
          {blooms.length === 0 && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-6 text-center">
              <p className="text-sm text-[#84a496]">
                المسي أي مكانٍ في الحديقة لتتفتّح أزهار الياسمين الليلي...
              </p>
            </div>
          )}

          {blooms.map((b) => (
            <div
              key={b.id}
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
              className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            >
              <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
                <circle cx="32" cy="32" r="24" fill="#c8e0b8" opacity="0.12" />
                {[0, 72, 144, 216, 288].map((deg) => (
                  <ellipse
                    key={deg}
                    cx="32"
                    cy="17"
                    rx="6"
                    ry="11"
                    fill="#f4f8f2"
                    opacity="0.92"
                    transform={`rotate(${deg} 32 32)`}
                  />
                ))}
                <circle cx="32" cy="32" r="5" fill="#e6c88a" />
              </svg>
            </div>
          ))}

          {/* Bottom Whisper Caption inside Garden */}
          {latestLine && (
            <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-xl border border-[#c8e0b8]/25 bg-[#071712]/88 px-5 py-3.5 text-start backdrop-blur-md">
              <p className="font-poetic text-xl text-[#eff5ef] sm:text-2xl">
                {latestLine}
              </p>
              {blooms.length === stage.content.bodyLines.length && (
                <p className="font-handwritten mt-1 text-lg text-[#c8e0b8]">
                  {stage.content.whisper}
                </p>
              )}
            </div>
          )}
        </div>
      </div>

      <footer className="mx-auto mt-8 flex w-full max-w-6xl items-center justify-between gap-3 border-t border-[#c8e0b8]/18 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#c8e0b8]/25 px-4 text-xs text-[#eff5ef] hover:border-[#c8e0b8] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#84a496] hover:text-[#eff5ef]"
        >
          <Compass className="h-4 w-4 text-[#c8e0b8]" />
          <span>٠٤ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#c8e0b8] px-5 text-xs font-medium text-[#071712] hover:bg-[#dcedd0] sm:text-sm"
        >
          <span>التالي: شاطئ المدّ</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
