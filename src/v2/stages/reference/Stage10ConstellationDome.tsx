"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass, RotateCcw } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { toArabicDigits } from "@/lib/format-ar";

const STARS = [
  { x: 110, y: 170 },
  { x: 155, y: 92 },
  { x: 245, y: 66 },
  { x: 335, y: 98 },
  { x: 375, y: 174 },
  { x: 245, y: 214 },
];

/**
 * STAGE 10 — QAMARI CONSTELLATION DOME FINALE
 * Interactive star-connection dome where connecting stars 1..6 completes
 * the constellation keepsake and unlocks the final blessing.
 */
export function Stage10ConstellationDome({
  stage,
  onPrev,
  onOpenAtlas,
  onNext,
}: V2StageProps) {
  const [connectedCount, setConnectedCount] = useState(1);
  const completed = connectedCount >= STARS.length;

  const handleStarClick = (idx: number) => {
    if (idx === connectedCount) {
      qamariAudio.playNote(392 + idx * 65);
      const next = connectedCount + 1;
      setConnectedCount(next);
      if (next >= STARS.length) {
        qamariAudio.playSfx("giftOpen");
      }
    }
  };

  const completeAll = () => {
    qamariAudio.playSfx("giftOpen");
    setConnectedCount(STARS.length);
  };

  const polyPoints = STARS.slice(0, connectedCount)
    .map((s) => `${s.x},${s.y}`)
    .join(" ");

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#060b18] px-5 pt-24 pb-12 text-[#f5efe6] sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center gap-7">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 text-start">
            <span className="text-xs font-medium text-[#dfc18a]">
              {stage.content.eyebrow}
            </span>
            <h2 className="font-poetic text-2xl text-[#f5efe6] sm:text-4xl">
              {stage.content.headline}
            </h2>
          </div>

          {!completed && (
            <button
              type="button"
              onClick={completeAll}
              className="min-h-11 rounded-xl border border-[#dfc18a]/40 px-4 text-xs text-[#dfc18a] hover:border-[#dfc18a]"
            >
              أكملي الكوكبة تلقائياً
            </button>
          )}
        </div>

        {/* Panoramic Star Dome Canvas */}
        <div className="relative overflow-hidden rounded-3xl border border-[#dfc18a]/25 bg-[radial-gradient(ellipse_at_50%_40%,#101c38_0%,#060b18_80%)] p-4">
          <svg viewBox="0 0 480 260" className="h-56 w-full sm:h-68">
            {connectedCount > 1 && (
              <polyline
                points={polyPoints}
                fill="none"
                stroke="#dfc18a"
                strokeWidth="1.8"
                strokeOpacity="0.85"
              />
            )}
            {completed && (
              <line
                x1={STARS[5].x}
                y1={STARS[5].y}
                x2={STARS[0].x}
                y2={STARS[0].y}
                stroke="#dfc18a"
                strokeWidth="1.5"
                strokeDasharray="4 5"
                strokeOpacity="0.7"
              />
            )}

            {STARS.map((star, idx) => {
              const isConnected = idx < connectedCount;
              const isNext = idx === connectedCount;
              return (
                <g
                  key={idx}
                  onClick={() => handleStarClick(idx)}
                  className={isNext ? "cursor-pointer" : ""}
                >
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r="22"
                    fill="transparent"
                  />
                  {isNext && (
                    <circle
                      cx={star.x}
                      cy={star.y}
                      r="14"
                      fill="none"
                      stroke="#dfc18a"
                      strokeWidth="1.2"
                      strokeOpacity="0.6"
                    />
                  )}
                  <circle
                    cx={star.x}
                    cy={star.y}
                    r={isConnected ? 6 : 4.5}
                    fill={isConnected ? "#dfc18a" : "#8f9ab8"}
                  />
                  <text
                    x={star.x}
                    y={star.y - 12}
                    textAnchor="middle"
                    fill={isConnected ? "#f5efe6" : "#8f9ab8"}
                    fontSize="11"
                  >
                    {toArabicDigits(idx + 1)}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Final Keepsake Blessing */}
        {completed ? (
          <article className="space-y-4 border-s-2 border-[#dfc18a] ps-6 text-start">
            {stage.content.bodyLines.map((line, i) => (
              <p key={i} className="font-poetic text-xl leading-relaxed text-[#f5efe6] sm:text-2xl">
                {line}
              </p>
            ))}
            <p className="font-handwritten text-2xl text-[#dfc18a]">
              {stage.content.closing}
            </p>
            <p className="text-xs text-[#8f9ab8]">{stage.content.whisper}</p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <ShareTriggerButton
                label="شاركي هذه اللحظة"
                payload={{
                  shareId: stage.id,
                  category: stage.shareCategory,
                  sourceScene: stage.worldId,
                  eyebrow: stage.content.eyebrow,
                  title: stage.titleAr,
                  body: stage.content.bodyLines.join("\n\n"),
                  closing: stage.content.closing,
                  sourceRoute: "/v2",
                }}
              />
              <button
                type="button"
                onClick={onOpenAtlas}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#f5efe6] px-5 text-xs font-medium text-[#060b18] hover:bg-[#ead4aa] sm:text-sm"
              >
                <Compass className="h-4 w-4" strokeWidth={1.6} />
                <span>استكشفي أطلس العشرين عالماً</span>
              </button>
              <button
                type="button"
                onClick={onNext}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#f5efe6]/20 px-4 text-xs text-[#f5efe6] hover:border-[#dfc18a]"
              >
                <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
                <span>إعادة من البداية</span>
              </button>
            </div>
          </article>
        ) : (
          <p className="text-center text-sm text-[#8f9ab8]">
            اضغطي على النجمة رقم{" "}
            <span className="text-[#dfc18a]">
              {toArabicDigits(connectedCount + 1)}
            </span>{" "}
            لإكمال الكوكبة.
          </p>
        )}
      </div>

      <footer className="mx-auto mt-8 flex w-full max-w-5xl items-center justify-between gap-3 border-t border-[#dfc18a]/20 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#dfc18a]/30 px-4 text-xs text-[#f5efe6] hover:border-[#dfc18a] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <span className="tabular-nums text-xs text-[#8f9ab8]">١٠ / ١٠</span>

        <Link
          href="/"
          className="inline-flex min-h-11 items-center rounded-xl border border-[#f5efe6]/20 px-4 text-xs text-[#c7c0d4] hover:border-[#dfc18a] hover:text-[#f5efe6]"
        >
          النسخة السابقة (V1)
        </Link>
      </footer>
    </section>
  );
}
