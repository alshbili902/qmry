"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronRight,
  Compass,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { qamariConfig } from "@/config/qamari-content";
import { QAMARI_ACTS } from "@/config/qamari-pages-100";
import { CINEMATIC_EASE } from "@/config/motion";
import { useExperience } from "@/context/experience-context";
import { toArabicChapterNumber, toArabicDigits } from "@/lib/format-ar";
import { LunarCrest } from "@/components/ui/LunarCrest";

/**
 * Whisper-quiet cinematic HUD supporting all 100 pages:
 * - Top-start (right in RTL): Lunar emblem + page counter (٠١ / ١٠٠) + 10-Act Cosmic Atlas drawer
 * - Top-end (left in RTL): Floating music control (play/pause, mute, expandable volume)
 * - Bottom-start (right in RTL): Subtle back button for flagship scenes (bespoke pages have their own bottom nav)
 */
export function ExperienceHud() {
  const {
    sceneIndex,
    totalScenes,
    visitedScenes,
    audio,
    prefersReducedMotion,
    goToScene,
    prevScene,
    toggleMusic,
    toggleMute,
    setVolume,
  } = useExperience();

  const [chaptersOpen, setChaptersOpen] = useState(false);
  const [volumeOpen, setVolumeOpen] = useState(false);
  const [selectedActId, setSelectedActId] = useState(1);
  const [jumpInput, setJumpInput] = useState("");

  const chaptersRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLDivElement | null>(null);

  // Sync active act tab when opening drawer
  useEffect(() => {
    if (chaptersOpen) {
      const currentPage = sceneIndex + 1;
      const act = QAMARI_ACTS.find(
        (a) => currentPage >= a.startPage && currentPage <= a.endPage
      );
      if (act) setSelectedActId(act.id);
    }
  }, [chaptersOpen, sceneIndex]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (chaptersRef.current && !chaptersRef.current.contains(target)) {
        setChaptersOpen(false);
      }
      if (audioRef.current && !audioRef.current.contains(target)) {
        setVolumeOpen(false);
      }
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setChaptersOpen(false);
        setVolumeOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const currentSceneMeta = qamariConfig.scenes[sceneIndex];
  const progressPercent = ((sceneIndex + 1) / totalScenes) * 100;
  const activeAct =
    QAMARI_ACTS.find((a) => a.id === selectedActId) ?? QAMARI_ACTS[0];
  const actScenes = qamariConfig.scenes.slice(
    activeAct.startPage - 1,
    activeAct.endPage
  );

  const handleQuickJump = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(jumpInput, 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= totalScenes) {
      goToScene(parsed - 1);
      setJumpInput("");
      setChaptersOpen(false);
    }
  };

  // Bespoke pages (indices 6..98) already include an integrated bottom Prev/Next bar
  const showFloatingBack =
    sceneIndex > 0 && (sceneIndex < 6 || sceneIndex === totalScenes - 1);

  return (
    <>
      {/* Subtle 2px hairline progress across top edge (fills from right in RTL) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[2px] bg-[#f5efe6]/[0.06]"
      >
        <div
          className="h-full origin-right bg-[#dfc18a]/75 transition-transform duration-700 ease-out"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Top Cinematic Header Controls */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-start justify-between gap-2 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8 sm:pt-6">
        {/* Top-Start (Right in RTL): Identity, 100-Page Atlas & 1,000-Page Universe Entry */}
        <div ref={chaptersRef} className="pointer-events-auto relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => setChaptersOpen((v) => !v)}
            aria-expanded={chaptersOpen}
            aria-label={qamariConfig.ui.chaptersMenuLabel}
            className="surface-nocturne group flex min-h-11 items-center gap-2.5 rounded-xl px-3.5 py-2 text-ivory transition-[border-color,background-color,transform] duration-200 hover:border-champagne/40 hover:bg-surface-raised active:scale-[0.98]"
          >
            <LunarCrest className="h-[18px] w-[18px] shrink-0 text-champagne" />
            <span className="flex items-center gap-2 text-sm font-medium">
              <span className="font-poetic text-base text-ivory">
                {qamariConfig.identity.projectNameAr}
              </span>
              <span
                aria-hidden="true"
                className="h-3.5 w-[1px] bg-ivory/15"
              />
              <span className="tabular-nums text-xs text-champagne">
                {toArabicChapterNumber(sceneIndex)} /{" "}
                {toArabicChapterNumber(totalScenes - 1)}
              </span>
              <span className="hidden max-w-[140px] truncate text-xs text-mist sm:inline">
                {currentSceneMeta?.title}
              </span>
            </span>
          </button>

          <Link
            href="/universe"
            aria-label="استكشاف كون الألف تجربة"
            className="surface-nocturne inline-flex min-h-11 items-center gap-2 rounded-xl border-champagne/30 px-3 py-2 text-xs text-champagne-soft transition-[border-color,background-color,transform] duration-200 hover:border-champagne/65 hover:bg-surface-raised active:scale-[0.98]"
          >
            <Compass className="h-4 w-4 shrink-0 text-champagne" strokeWidth={1.6} />
            <span className="hidden md:inline">كون ١٠٠٠ تجربة</span>
            <span className="tabular-nums md:hidden">١٠٠٠</span>
          </Link>

          <AnimatePresence>
            {chaptersOpen && (
              <motion.nav
                aria-label="أطلس المئة صفحة"
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                transition={{ duration: 0.22, ease: CINEMATIC_EASE }}
                className="surface-letter absolute start-0 top-14 w-[calc(100vw-2rem)] max-w-sm rounded-2xl p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="text-xs font-medium text-champagne">
                    أطلس الرحلة · ١٠٠ صفحة
                  </span>
                  <span className="tabular-nums text-xs text-slate-quiet">
                    تمت زيارة {toArabicDigits(visitedScenes.length)}
                  </span>
                </div>

                {/* Quick Page Jump Form */}
                <form
                  onSubmit={handleQuickJump}
                  className="mb-3 flex items-center gap-2"
                >
                  <input
                    type="number"
                    min={1}
                    max={totalScenes}
                    value={jumpInput}
                    onChange={(e) => setJumpInput(e.target.value)}
                    placeholder="انتقلي إلى رقم صفحة (1 - 100)"
                    aria-label="انتقال مباشر إلى رقم الصفحة"
                    dir="ltr"
                    className="min-h-11 flex-1 rounded-xl border border-hairline bg-void/70 px-3 text-end text-xs text-ivory placeholder:text-slate-quiet"
                  />
                  <button
                    type="submit"
                    className="min-h-11 rounded-xl border border-hairline-gold bg-surface-elevated px-3.5 text-xs text-ivory transition-colors hover:border-champagne active:scale-[0.98]"
                  >
                    انتقال
                  </button>
                </form>

                {/* 10 Celestial Acts Selector */}
                <div className="mb-3 grid grid-cols-5 gap-1.5">
                  {QAMARI_ACTS.map((act) => {
                    const isActiveAct = act.id === selectedActId;
                    return (
                      <button
                        key={act.id}
                        type="button"
                        onClick={() => setSelectedActId(act.id)}
                        className={`min-h-11 rounded-xl border text-xs tabular-nums transition-colors ${
                          isActiveAct
                            ? "border-champagne/60 bg-surface-elevated text-champagne"
                            : "border-hairline bg-void/50 text-slate-quiet hover:text-ivory"
                        }`}
                      >
                        {act.arabicNumber}
                      </button>
                    );
                  })}
                </div>

                {/* Selected Act Title */}
                <div className="mb-2 border-b border-hairline pb-2 text-start">
                  <p className="font-poetic text-base text-ivory">
                    الباب {activeAct.arabicNumber} · {activeAct.title}
                  </p>
                  <p className="text-xs text-slate-quiet">{activeAct.subtitle}</p>
                </div>

                {/* 10 Pages inside the selected Act */}
                <ul className="quiet-scroll max-h-60 space-y-1 overflow-y-auto pe-1">
                  {actScenes.map((scene) => {
                    const isCurrent = scene.id === sceneIndex;
                    const isVisited = visitedScenes.includes(scene.id);
                    return (
                      <li key={scene.id}>
                        <button
                          type="button"
                          onClick={() => {
                            goToScene(scene.id);
                            setChaptersOpen(false);
                          }}
                          className={`flex min-h-11 w-full items-center justify-between rounded-xl px-3 py-1.5 text-start text-sm transition-colors duration-150 ${
                            isCurrent
                              ? "border border-champagne/35 bg-surface-elevated text-ivory"
                              : "border border-transparent text-mist hover:bg-surface-raised hover:text-ivory"
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-3">
                            <span
                              className={`tabular-nums text-xs ${
                                isCurrent ? "text-champagne" : "text-slate-quiet"
                              }`}
                            >
                              {scene.arabicNumber}
                            </span>
                            <span className="truncate">{scene.title}</span>
                          </span>
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              isCurrent
                                ? "bg-champagne"
                                : isVisited
                                ? "bg-ivory/40"
                                : "bg-ivory/12"
                            }`}
                          />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>

        {/* Top-End (Left in RTL): Floating Music Controller */}
        <div ref={audioRef} className="pointer-events-auto relative">
          <div className="surface-nocturne flex items-center gap-0.5 rounded-xl p-1">
            <button
              type="button"
              onClick={() => void toggleMusic()}
              aria-label={
                audio.isPlaying
                  ? qamariConfig.ui.musicPauseLabel
                  : qamariConfig.ui.musicPlayLabel
              }
              className="flex h-11 w-11 items-center justify-center rounded-lg text-ivory transition-colors duration-150 hover:bg-ivory/[0.08] hover:text-champagne"
            >
              {audio.isBuffering ? (
                <Loader2 className="h-4 w-4 animate-spin text-champagne" strokeWidth={1.6} />
              ) : audio.isPlaying ? (
                <Pause className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Play className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>

            <div className="hidden items-center gap-2.5 px-2 sm:flex">
              <div
                aria-hidden="true"
                className="flex h-3.5 items-end gap-[2.5px]"
              >
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2px] rounded-full bg-champagne ${
                      audio.isPlaying && !audio.isMuted
                        ? "audio-bar h-full"
                        : "h-1 opacity-40"
                    }`}
                    style={
                      audio.isPlaying && !audio.isMuted
                        ? { animationDelay: `${bar * 0.24}s` }
                        : undefined
                    }
                  />
                ))}
              </div>
              <span className="max-w-[160px] truncate text-xs text-mist">
                {audio.movementTitleAr || qamariConfig.audio.trackTitleAr}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={
                audio.isMuted
                  ? qamariConfig.ui.musicUnmuteLabel
                  : qamariConfig.ui.musicMuteLabel
              }
              className="flex h-11 w-11 items-center justify-center rounded-lg text-mist transition-colors duration-150 hover:bg-ivory/[0.08] hover:text-ivory"
            >
              {audio.isMuted || audio.volume === 0 ? (
                <VolumeX className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Volume2 className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>

            <button
              type="button"
              onClick={() => setVolumeOpen((v) => !v)}
              aria-expanded={volumeOpen}
              aria-label={qamariConfig.ui.volumeLabel}
              className="flex h-11 w-11 items-center justify-center rounded-lg text-mist transition-colors duration-150 hover:bg-ivory/[0.08] hover:text-ivory"
            >
              <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          <AnimatePresence>
            {volumeOpen && (
              <motion.div
                initial={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -6 }}
                transition={{ duration: 0.2, ease: CINEMATIC_EASE }}
                className="surface-letter absolute end-0 top-14 w-56 rounded-2xl p-4"
              >
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="text-mist">
                    {qamariConfig.ui.volumeLabel}
                  </span>
                  <span className="tabular-nums text-champagne">
                    {toArabicDigits(
                      Math.round((audio.isMuted ? 0 : audio.volume) * 100)
                    )}
                    ٪
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audio.isMuted ? 0 : audio.volume}
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  aria-label={qamariConfig.ui.volumeLabel}
                  className="qamari-slider w-full"
                />

                {audio.hasError && audio.errorMessageAr && (
                  <div className="mt-3 space-y-2 border-t border-hairline pt-3 text-start">
                    <p className="text-xs leading-relaxed text-rose-velvet">
                      {audio.errorMessageAr}
                    </p>
                    <a
                      href={audio.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl border border-hairline-gold bg-surface-elevated px-3 text-xs text-champagne-soft transition-colors hover:border-champagne"
                    >
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>فتح المقطع على يوتيوب</span>
                    </a>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      {/* Bottom-Start (Right in RTL): Quiet Back Navigation for Flagship Scenes */}
      <AnimatePresence>
        {showFloatingBack && (
          <motion.div
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 8 }}
            transition={{ duration: 0.3, ease: CINEMATIC_EASE }}
            className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] start-4 z-30 sm:bottom-6 sm:start-8"
          >
            <button
              type="button"
              onClick={prevScene}
              aria-label={qamariConfig.ui.backLabel}
              className="surface-nocturne pointer-events-auto flex min-h-11 items-center gap-2 rounded-xl px-3.5 py-2 text-xs text-mist transition-[border-color,color,transform] duration-200 hover:border-champagne/35 hover:text-ivory active:scale-[0.98]"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
              <span>{qamariConfig.ui.backLabel}</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
