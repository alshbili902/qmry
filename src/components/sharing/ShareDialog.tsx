"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  Image as ImageIcon,
  Link2,
  Loader2,
  X,
} from "lucide-react";
import {
  ActionFeedback,
  ExportScale,
  SharePayload,
} from "@/lib/sharing/types";
import { resolveShareDesign } from "@/lib/sharing/SceneAwareTemplateEngine";
import { ShareService } from "@/lib/sharing/ShareService";
import { ShareArtCanvas } from "@/components/sharing/ShareArtCanvas";
import { CINEMATIC_EASE, modalVariants } from "@/config/motion";

interface ShareDialogProps {
  payload: SharePayload | null;
  onClose: () => void;
}

export function ShareDialog({ payload, onClose }: ShareDialogProps) {
  const exportRef = useRef<HTMLDivElement | null>(null);

  const [selectedTemplateId, setSelectedTemplateId] = useState<string | undefined>(
    undefined
  );
  const [scale, setScale] = useState<ExportScale>(2);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<ActionFeedback>({
    status: "idle",
    message: "",
  });

  // Reset variation & feedback when opening a new item
  useEffect(() => {
    setSelectedTemplateId(undefined);
    setFeedback({ status: "idle", message: "" });
    setBusyAction(null);
  }, [payload?.shareId]);

  useEffect(() => {
    if (!payload) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !busyAction) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [payload, busyAction, onClose]);

  const design = useMemo(
    () => (payload ? resolveShareDesign(payload, selectedTemplateId) : null),
    [payload, selectedTemplateId]
  );

  const runAction = async (
    actionKey: string,
    fn: () => Promise<{ ok: boolean; usedFallback?: boolean; messageAr: string }>
  ) => {
    if (busyAction || !payload) return;
    setBusyAction(actionKey);
    setFeedback({ status: "loading", message: "جاري التجهيز بدقة عالية..." });
    try {
      const res = await fn();
      setFeedback({
        status: !res.ok
          ? "error"
          : res.usedFallback
          ? "fallback"
          : "success",
        message: res.messageAr,
      });
    } catch {
      setFeedback({
        status: "error",
        message: "حدث خطأ غير متوقع أثناء التصدير.",
      });
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <AnimatePresence>
      {payload && design && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-dialog-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28 }}
          onClick={() => !busyAction && onClose()}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050712]/84 p-3 backdrop-blur-md sm:p-6"
        >
          <motion.div
            custom={false}
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={(e) => e.stopPropagation()}
            className="surface-letter quiet-scroll relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-3xl p-5 sm:p-8"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div className="space-y-1 text-start">
                <span className="text-xs text-champagne">
                  استوديو المشاركة · {design.categoryLabelAr}
                </span>
                <h2
                  id="share-dialog-title"
                  className="font-poetic text-2xl text-ivory sm:text-3xl"
                >
                  شاركي هذه اللحظة من عالم قمري
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                disabled={Boolean(busyAction)}
                aria-label="إغلاق نافذة المشاركة"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline text-mist transition-colors hover:border-champagne/45 hover:text-ivory disabled:opacity-40"
              >
                <X className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {/* Responsive Split: Live Artwork Preview + Controls */}
            <div className="mt-6 grid grid-cols-1 items-start gap-7 lg:grid-cols-12">
              {/* Scaled Live Preview Column */}
              <div className="flex flex-col items-center lg:col-span-6">
                <div className="w-full overflow-hidden rounded-2xl border border-hairline bg-[#040610] p-3">
                  <div className="mx-auto flex justify-center overflow-hidden">
                    <div
                      style={{
                        width: "100%",
                        maxWidth: "320px",
                      }}
                      className="flex justify-center"
                    >
                      <div
                        style={{
                          transform: "scale(0.58)",
                          transformOrigin: "top center",
                          width: `${design.template.exportWidth}px`,
                          marginBottom: `-${Math.round(
                            design.computedMinHeight * 0.42
                          )}px`,
                        }}
                      >
                        <ShareArtCanvas payload={payload} design={design} />
                      </div>
                    </div>
                  </div>
                </div>
                <p className="mt-2.5 text-center text-xs text-slate-quiet">
                  معاينة مطابقة تماماً للصورة المُصدّرة بدقة{" "}
                  <bdi dir="ltr">{scale}x PNG</bdi>
                </p>
              </div>

              {/* Controls & 4 Primary Share Actions */}
              <div className="space-y-6 text-start lg:col-span-6">
                {/* Visual Variations */}
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-mist">
                    اختاري النمط البصري المناسب للمشهد:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {design.availableTemplates.map((tpl) => {
                      const active = tpl.id === design.template.id;
                      return (
                        <button
                          key={tpl.id}
                          type="button"
                          onClick={() => setSelectedTemplateId(tpl.id)}
                          className={`min-h-10 rounded-xl border px-3.5 text-xs transition-colors ${
                            active
                              ? "border-champagne bg-surface-elevated text-ivory"
                              : "border-hairline bg-indigo-night/55 text-mist hover:border-champagne/40 hover:text-ivory"
                          }`}
                        >
                          {tpl.nameAr} · {tpl.variantLabelAr}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Export Resolution Scale */}
                <div className="space-y-2.5">
                  <p className="text-xs font-medium text-mist">دقة الصورة:</p>
                  <div className="flex items-center gap-2">
                    {([2, 3] as ExportScale[]).map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setScale(val)}
                        className={`min-h-10 rounded-xl border px-4 text-xs transition-colors ${
                          scale === val
                            ? "border-champagne bg-surface-elevated text-champagne-soft"
                            : "border-hairline bg-indigo-night/50 text-mist hover:text-ivory"
                        }`}
                      >
                        {val === 2 ? "عالية (2x)" : "فائقة (3x)"}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 4 PRIMARY ACTIONS */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {/* 1. Save as Image */}
                  <button
                    type="button"
                    disabled={Boolean(busyAction)}
                    onClick={() =>
                      runAction("save-img", async () => {
                        if (!exportRef.current) {
                          return { ok: false, messageAr: "تعذّر الوصول لمعاينة الصورة." };
                        }
                        return ShareService.saveAsImage(
                          exportRef.current,
                          payload,
                          design.template.id,
                          scale
                        );
                      })
                    }
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-ivory px-4 text-sm font-medium text-void transition-colors hover:bg-champagne-soft disabled:opacity-50"
                  >
                    {busyAction === "save-img" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Download className="h-4 w-4" strokeWidth={1.7} />
                    )}
                    <span>حفظ كصورة</span>
                  </button>

                  {/* 2. Copy as Image */}
                  <button
                    type="button"
                    disabled={Boolean(busyAction)}
                    onClick={() =>
                      runAction("copy-img", async () => {
                        if (!exportRef.current) {
                          return { ok: false, messageAr: "تعذّر الوصول لمعاينة الصورة." };
                        }
                        return ShareService.copyAsImage(
                          exportRef.current,
                          payload,
                          design.template.id,
                          scale
                        );
                      })
                    }
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-hairline-gold bg-indigo-night/80 px-4 text-sm text-ivory transition-colors hover:border-champagne hover:bg-surface-elevated disabled:opacity-50"
                  >
                    {busyAction === "copy-img" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <ImageIcon className="h-4 w-4 text-champagne" strokeWidth={1.6} />
                    )}
                    <span>نسخ كصورة</span>
                  </button>

                  {/* 3. Copy Text */}
                  <button
                    type="button"
                    disabled={Boolean(busyAction)}
                    onClick={() =>
                      runAction("copy-text", () =>
                        ShareService.copyText(payload)
                      )
                    }
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-hairline bg-indigo-night/65 px-4 text-sm text-ivory transition-colors hover:border-champagne/45 disabled:opacity-50"
                  >
                    <Copy className="h-4 w-4 text-champagne" strokeWidth={1.6} />
                    <span>نسخ النص</span>
                  </button>

                  {/* 4. Share as Link */}
                  <button
                    type="button"
                    disabled={Boolean(busyAction) || payload.isPrivateMemory}
                    onClick={() =>
                      runAction("share-link", () =>
                        ShareService.shareLink(payload)
                      )
                    }
                    className="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl border border-hairline bg-indigo-night/65 px-4 text-sm text-ivory transition-colors hover:border-champagne/45 disabled:opacity-45"
                  >
                    <Link2 className="h-4 w-4 text-champagne" strokeWidth={1.6} />
                    <span>مشاركة كرابط</span>
                  </button>
                </div>

                {/* Live Feedback Banner */}
                <AnimatePresence mode="wait">
                  {feedback.status !== "idle" && (
                    <motion.div
                      key={`${feedback.status}-${feedback.message}`}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25, ease: CINEMATIC_EASE }}
                      role="status"
                      className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-xs leading-relaxed sm:text-sm ${
                        feedback.status === "error"
                          ? "border-rose-velvet/50 bg-rose-deep/20 text-ivory"
                          : "border-champagne/40 bg-indigo-night/80 text-champagne-soft"
                      }`}
                    >
                      {feedback.status === "success" ||
                      feedback.status === "fallback" ? (
                        <Check className="h-4 w-4 shrink-0 text-champagne" />
                      ) : feedback.status === "loading" ? (
                        <Loader2 className="h-4 w-4 shrink-0 animate-spin text-champagne" />
                      ) : null}
                      <span>{feedback.message}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Dedicated Full-Size Offscreen Export Surface (Exact 540px × adaptive height, 1:1 with preview) */}
            <div
              aria-hidden="true"
              className="pointer-events-none fixed top-0 -left-[9999px] z-[-1] opacity-100"
            >
              <ShareArtCanvas
                innerRef={exportRef}
                payload={payload}
                design={design}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
