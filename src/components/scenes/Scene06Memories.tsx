"use client";

import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { qamariConfig } from "@/config/qamari-content";
import { CINEMATIC_EASE, modalVariants } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { CinematicButton } from "@/components/ui/CinematicButton";
import { ShareTriggerButton } from "@/components/sharing/ShareTriggerButton";
import { toArabicDigits } from "@/lib/format-ar";

/**
 * SCENE 06 — THE MEMORY UNIVERSE
 * Curated poetic memory gallery with bespoke artistic placeholder frames
 * ready to accept real personal photographs simply by editing qamari-content.ts.
 * Supports RTL swipe gestures, keyboard arrows, filmstrip thumbnails, and full-screen viewing.
 */
export function Scene06Memories() {
  const { nextScene, playSfx, prefersReducedMotion } = useExperience();
  const content = qamariConfig.scene06Memories;
  const items = content.items;

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeItem = items[activeIndex] ?? items[0];

  const goPrev = useCallback(() => {
    playSfx("transition");
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  }, [items.length, playSfx]);

  const goNext = useCallback(() => {
    playSfx("transition");
    setActiveIndex((prev) => (prev + 1) % items.length);
  }, [items.length, playSfx]);

  // Keyboard navigation (RTL: ArrowLeft moves forward, ArrowRight moves backward)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && lightboxOpen) {
        setLightboxOpen(false);
      } else if (e.key === "ArrowLeft") {
        goNext();
      } else if (e.key === "ArrowRight") {
        goPrev();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, lightboxOpen]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    // RTL natural drag: dragging right advances in RTL or dragging left moves next
    if (info.offset.x > 55) {
      goNext();
    } else if (info.offset.x < -55) {
      goPrev();
    }
  };

  return (
    <section
      aria-label={qamariConfig.scenes[5].title}
      className="relative flex min-h-dvh w-full flex-col justify-center overflow-hidden bg-void px-6 pt-24 pb-24 sm:px-12 lg:px-20"
    >
      {/* Subtle Astronomical Gallery Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(ellipse 74% 60% at 32% 38%, rgba(36, 40, 82, 0.42) 0%, rgba(11, 16, 36, 0.9) 55%, #050712 100%)",
        }}
      />

      <div className="relative z-20 mx-auto w-full max-w-6xl">
        {/* Asymmetric Gallery Layout: Portrait Frame + Poetic Editorial Details */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Column (Right in RTL) */}
          <div className="space-y-6 text-start lg:col-span-5">
            <div className="space-y-2.5">
              <p className="text-xs font-medium text-champagne">
                {content.eyebrow}
              </p>
              <h2 className="font-poetic text-3xl font-normal text-ivory sm:text-4xl">
                {content.heading}
              </h2>
              <p className="text-sm text-mist">{content.subtitle}</p>
            </div>

            {/* Active Memory Details */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -8 }}
                transition={{ duration: 0.4, ease: CINEMATIC_EASE }}
                className="space-y-3 border-s border-hairline-gold ps-5"
              >
                <div className="flex items-center gap-3 text-xs text-champagne">
                  <span className="tabular-nums">{activeItem.numberLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeItem.chapterTag}</span>
                </div>
                <h3 className="font-poetic text-2xl font-normal text-ivory sm:text-3xl">
                  {activeItem.title}
                </h3>
                <p className="font-narrative text-sm text-mist sm:text-base">
                  {activeItem.caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Filmstrip Thumbnails */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {items.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      playSfx("transition");
                      setActiveIndex(idx);
                    }}
                    aria-label={`${item.numberLabel} — ${item.title}`}
                    aria-current={isSelected ? "true" : undefined}
                    className={`relative h-14 w-12 overflow-hidden rounded-lg border transition-[border-color,opacity] duration-200 ${
                      isSelected
                        ? "border-champagne ring-1 ring-champagne/40"
                        : "border-hairline opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={item.imageSrc}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>

            {/* Navigation Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="الإطار السابق"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-indigo-night/70 text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
              >
                <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="الإطار التالي"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-indigo-night/70 text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
              >
                <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
              </button>

              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/70 px-4 text-xs text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
              >
                <Maximize2 className="h-3.5 w-3.5" strokeWidth={1.6} />
                <span>{content.fullscreenLabel}</span>
              </button>

              <ShareTriggerButton
                payload={{
                  shareId: `memory-${activeItem.id}`,
                  category: "memory",
                  sourceScene: "memories",
                  eyebrow: `كون الذكريات · ${activeItem.chapterTag}`,
                  title: activeItem.title,
                  body: activeItem.caption,
                  imageSrc: activeItem.imageSrc,
                  imageAlt: activeItem.alt,
                  sourceRoute: "/",
                }}
              />

              <span className="ms-auto tabular-nums text-xs text-slate-quiet">
                {toArabicDigits(activeIndex + 1)} / {toArabicDigits(items.length)}
              </span>
            </div>

            {activeItem.isArtisticPlaceholder && (
              <p className="text-xs text-slate-quiet">
                {content.placeholderNote}
              </p>
            )}
          </div>

          {/* Curated Framed Artwork Stage (Swipeable on Mobile & Desktop) */}
          <div className="lg:col-span-7">
            <div className="mx-auto max-w-md lg:max-w-lg">
              <AnimatePresence mode="wait">
                <motion.figure
                  key={activeItem.id}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  onDragEnd={handleDragEnd}
                  initial={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: prefersReducedMotion ? 1 : 0.98 }}
                  transition={{ duration: 0.45, ease: CINEMATIC_EASE }}
                  className="group relative cursor-grab overflow-hidden rounded-2xl border border-hairline-gold bg-indigo-night/90 p-3 shadow-2xl active:cursor-grabbing"
                >
                  <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-void">
                    {!failedImages[activeItem.id] ? (
                      <img
                        src={activeItem.imageSrc}
                        alt={activeItem.alt}
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [activeItem.id]: true,
                          }))
                        }
                        className="h-full w-full select-none object-cover"
                        draggable={false}
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center">
                        <span className="font-poetic text-2xl text-champagne">
                          {activeItem.title}
                        </span>
                        <span className="text-xs text-slate-quiet">
                          مساحة مهيأة لإضافة صورتكِ هنا
                        </span>
                      </div>
                    )}

                    {/* Subtle Inner Museum Frame Hairline */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-3 rounded-lg border border-[#f5efe6]/[0.12]"
                    />
                  </div>
                </motion.figure>
              </AnimatePresence>

              <p className="mt-3 text-center text-xs text-slate-quiet">
                {content.swipeHint}
              </p>
            </div>
          </div>
        </div>

        {/* Proceed to Final Secret */}
        <div className="mt-10 flex justify-end border-t border-hairline pt-6">
          <CinematicButton variant="primary" withArrow onClick={nextScene}>
            {content.continueLabel}
          </CinematicButton>
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050712]/94 p-4 backdrop-blur-xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label={content.closeFullscreenLabel}
              className="absolute end-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl border border-hairline bg-indigo-night/80 text-ivory transition-colors hover:border-champagne/50"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>

            <motion.div
              custom={prefersReducedMotion}
              variants={modalVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[86dvh] w-full max-w-3xl flex-col items-center gap-4"
            >
              <div className="relative max-h-[70dvh] overflow-hidden rounded-2xl border border-hairline-gold bg-void p-2">
                <img
                  src={activeItem.imageSrc}
                  alt={activeItem.alt}
                  className="max-h-[66dvh] w-auto rounded-xl object-contain"
                />
              </div>

              <div className="max-w-xl text-center">
                <h3 className="font-poetic text-2xl text-ivory">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-mist">{activeItem.caption}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
