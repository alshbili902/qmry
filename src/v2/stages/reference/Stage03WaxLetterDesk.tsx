"use client";

import React, { useState } from "react";
import { ArrowLeft, ArrowRight, Compass } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

/**
 * STAGE 03 — THE WAX-SEALED PARCHMENT DESK
 * Deliberate break from dark cosmic visuals: warm ivory cotton paper, sepia ink,
 * and a tactile burgundy wax seal that cracks open to unfold a handwritten letter.
 */
export function Stage03WaxLetterDesk({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const [sealBroken, setSealBroken] = useState(false);

  const handleBreakSeal = () => {
    qamariAudio.playSfx("letterOpen");
    setSealBroken(true);
  };

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#f4ebda] px-5 pt-24 pb-12 text-[#261c16] sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center">
        <div className="mb-6 flex items-center justify-between border-b border-[#261c16]/15 pb-3">
          <span className="text-xs font-medium text-[#8f2d3b]">
            {stage.content.eyebrow}
          </span>
          <ShareTriggerButton
            compact
            className="!border-[#261c16]/20 !bg-[#efe3cd] !text-[#261c16]"
            payload={{
              shareId: stage.id,
              category: stage.shareCategory,
              sourceScene: stage.worldId,
              eyebrow: stage.content.eyebrow,
              title: stage.titleAr,
              body: stage.content.bodyLines.join("\n\n"),
              closing: stage.content.whisper,
              sourceRoute: "/v2",
            }}
          />
        </div>

        {!sealBroken ? (
          /* Folded Envelope with Tactile Crimson Wax Seal */
          <div className="flex flex-col items-center gap-8 border border-[#261c16]/20 bg-[#fbf6ec] px-6 py-14 text-center shadow-[0_24px_60px_rgba(38,28,22,0.12)] sm:px-12">
            <p className="font-poetic text-2xl text-[#261c16] sm:text-3xl">
              {stage.content.headline}
            </p>
            <p className="max-w-md text-sm text-[#6d5b4e]">
              مظروفٌ ورقي دافئ مختوم بالشمع الأحمر — اضغطي على الختم لفتحه وقراءة ما بداخله.
            </p>

            <button
              type="button"
              onClick={handleBreakSeal}
              aria-label="اكسرِي ختم الشمع لقراءة الرسالة"
              className="group relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#6b1d28] bg-[#8f2d3b] text-[#fbf6ec] shadow-[0_12px_28px_rgba(143,45,59,0.35)] transition-transform duration-200 hover:scale-105 active:scale-95"
            >
              <span className="font-handwritten text-2xl">قمري</span>
            </button>

            <span className="text-xs text-[#8f2d3b]">
              اضغطي على الختم الشمعي لفتح الرسالة
            </span>
          </div>
        ) : (
          /* Unfolded Handwritten Stationery Letter */
          <article className="space-y-6 border border-[#261c16]/18 bg-[#fdfaf2] p-7 text-start shadow-[0_24px_64px_rgba(38,28,22,0.12)] sm:p-12">
            <h2 className="font-handwritten text-3xl text-[#8f2d3b] sm:text-4xl">
              {stage.content.headline}
            </h2>

            <div className="space-y-5 border-s-2 border-[#8f2d3b]/30 ps-5">
              {stage.content.bodyLines.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="font-poetic text-xl leading-[1.95] text-[#261c16] sm:text-2xl"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="border-t border-[#261c16]/12 pt-5">
              <p className="font-handwritten text-2xl text-[#8f2d3b]">
                {stage.content.whisper}
              </p>
              <p className="mt-2 text-xs text-[#6d5b4e]">
                {stage.content.closing}
              </p>
            </div>
          </article>
        )}
      </div>

      {/* Light-mode High-Contrast Navigation Footer */}
      <footer className="mx-auto mt-8 flex w-full max-w-3xl items-center justify-between gap-3 border-t border-[#261c16]/15 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#261c16]/25 px-4 text-xs text-[#261c16] hover:bg-[#261c16]/5 sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#6d5b4e] hover:text-[#261c16]"
        >
          <Compass className="h-4 w-4 text-[#8f2d3b]" />
          <span>٠٣ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#261c16] px-5 text-xs font-medium text-[#fbf6ec] hover:bg-[#3d2e24] sm:text-sm"
        >
          <span>التالي: حديقة الياسمين</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
