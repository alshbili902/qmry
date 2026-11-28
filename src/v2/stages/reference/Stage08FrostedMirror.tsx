"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Compass, RotateCcw } from "lucide-react";
import { V2StageProps } from "./Stage01EclipseOpening";
import { qamariAudio } from "@/lib/audio-engine";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";

/**
 * STAGE 08 — FROSTED CONDENSATION MIRROR
 * Real HTML5 Canvas mist overlay erased physically with finger/mouse using
 * destination-out compositing, with accessible one-tap reveal & reset buttons.
 */
export function Stage08FrostedMirror({
  stage,
  onNext,
  onPrev,
  onOpenAtlas,
}: V2StageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  const paintFrost = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.globalCompositeOperation = "source-over";
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "rgba(186, 204, 218, 0.94)");
    grad.addColorStop(0.5, "rgba(148, 168, 186, 0.92)");
    grad.addColorStop(1, "rgba(176, 194, 210, 0.95)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(18, 24, 32, 0.65)";
    ctx.font = "18px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("امسحي الضباب بأصبعكِ هنا", canvas.width / 2, canvas.height / 2);
  };

  useEffect(() => {
    paintFrost();
  }, []);

  const wipeAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * canvas.width;
    const y = ((clientY - rect.top) / rect.height) * canvas.height;

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 36, 0, Math.PI * 2);
    ctx.fill();
  };

  const clearAllFrost = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    qamariAudio.playSfx("bloom");
    setRevealed(true);
  };

  const resetFrost = () => {
    setRevealed(false);
    paintFrost();
  };

  return (
    <section
      aria-label={stage.titleAr}
      className="relative flex min-h-dvh w-full flex-col justify-between bg-[#121820] px-5 pt-24 pb-12 text-[#edf2f7] sm:px-12 lg:px-20"
    >
      <div className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center gap-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 text-start">
            <span className="text-xs font-medium text-[#e4b27c]">
              {stage.content.eyebrow}
            </span>
            <h2 className="font-poetic text-2xl text-[#edf2f7] sm:text-4xl">
              {stage.content.headline}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={clearAllFrost}
              className="min-h-11 rounded-xl border border-[#e4b27c]/40 bg-[#1c2530] px-3.5 text-xs text-[#e4b27c] hover:border-[#e4b27c]"
            >
              امسحي الضباب بالكامل
            </button>
            <button
              type="button"
              onClick={resetFrost}
              aria-label="إعادة الضباب"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#edf2f7]/15 text-[#95a5b5] hover:text-[#edf2f7]"
            >
              <RotateCcw className="h-4 w-4" strokeWidth={1.6} />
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

        {/* Tactile Frosted Mirror Frame */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#e4b27c]/30 bg-[radial-gradient(circle_at_50%_30%,#38281c_0%,#171b22_75%)] p-8 text-center shadow-[0_24px_60px_rgba(0,0,0,0.55)] sm:p-14">
          {/* Underlying Warm Candlelit Reflection */}
          <div className="relative z-0 space-y-5">
            {stage.content.bodyLines.map((line, idx) => (
              <p
                key={idx}
                className="font-poetic text-xl leading-relaxed text-[#f7eee2] sm:text-2xl"
              >
                {line}
              </p>
            ))}
            <p className="font-handwritten text-2xl text-[#e4b27c] sm:text-3xl">
              {stage.content.whisper}
            </p>
          </div>

          {/* Interactive HTML5 Condensation Canvas */}
          <canvas
            ref={canvasRef}
            width={680}
            height={320}
            onPointerDown={(e) => {
              drawingRef.current = true;
              wipeAt(e.clientX, e.clientY);
              setRevealed(true);
            }}
            onPointerMove={(e) => {
              if (!drawingRef.current) return;
              wipeAt(e.clientX, e.clientY);
            }}
            onPointerUp={() => {
              drawingRef.current = false;
            }}
            onPointerLeave={() => {
              drawingRef.current = false;
            }}
            style={{ touchAction: "none" }}
            aria-label="لوح مرآة مغطى بالضباب يمكن مسحه باللمس"
            className="absolute inset-0 z-10 h-full w-full cursor-pointer"
          />
        </div>

        <p className="text-center text-xs text-[#95a5b5]">
          {revealed
            ? stage.content.closing
            : "اسحبي إصبعكِ فوق المرآة لمسح الضباب، أو استخدمي زر المسح أعلاه."}
        </p>
      </div>

      <footer className="mx-auto mt-8 flex w-full max-w-4xl items-center justify-between gap-3 border-t border-[#edf2f7]/12 pt-4">
        <button
          type="button"
          onClick={onPrev}
          className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-[#edf2f7]/20 px-4 text-xs text-[#edf2f7] hover:border-[#e4b27c] sm:text-sm"
        >
          <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
          <span>السابق</span>
        </button>

        <button
          type="button"
          onClick={onOpenAtlas}
          className="inline-flex min-h-11 items-center gap-2 text-xs text-[#95a5b5] hover:text-[#edf2f7]"
        >
          <Compass className="h-4 w-4 text-[#e4b27c]" />
          <span>٠٨ / ١٠</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-[#e4b27c] px-5 text-xs font-medium text-[#121820] hover:bg-[#f0c492] sm:text-sm"
        >
          <span>التالي: أوتار السماء</span>
          <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        </button>
      </footer>
    </section>
  );
}
