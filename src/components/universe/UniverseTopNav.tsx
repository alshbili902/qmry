"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Compass,
  ExternalLink,
  Loader2,
  Pause,
  Play,
  Shuffle,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import { AudioSnapshot, qamariAudio } from "@/lib/audio-engine";
import { getRandomExperience } from "@/universe/registry";
import { LunarCrest } from "@/components/ui/LunarCrest";
import { toArabicDigits } from "@/lib/format-ar";

interface UniverseTopNavProps {
  currentExperienceId?: string;
}

export function UniverseTopNav({ currentExperienceId }: UniverseTopNavProps) {
  const router = useRouter();
  const [audio, setAudio] = useState<AudioSnapshot>(() =>
    qamariAudio.getSnapshot()
  );
  const [volumeOpen, setVolumeOpen] = useState(false);
  const volumeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    return qamariAudio.subscribe(setAudio);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (volumeRef.current && !volumeRef.current.contains(e.target as Node)) {
        setVolumeOpen(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const handleRandom = () => {
    qamariAudio.playSfx("transition");
    const next = getRandomExperience(currentExperienceId);
    router.push(next.route);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-[#050712]/82 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 sm:px-8">
        {/* Start (Right in RTL): Main Experience + Universe Directory */}
        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline bg-indigo-night/75 px-3 text-sm text-ivory transition-colors hover:border-champagne/45"
          >
            <LunarCrest className="h-4 w-4 text-champagne" />
            <span className="font-poetic text-base">إلى قمري</span>
          </Link>

          <Link
            href="/universe"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline px-3 text-xs text-mist transition-colors hover:border-champagne/40 hover:text-ivory sm:text-sm"
          >
            <Compass className="h-4 w-4 text-champagne" strokeWidth={1.6} />
            <span className="hidden sm:inline">كون الألف تجربة</span>
          </Link>
        </div>

        {/* End (Left in RTL): Random Experience + Persistent Music Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handleRandom}
            aria-label="الانتقال إلى تجربة عشوائية"
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline-gold bg-indigo-night/80 px-3 text-xs text-champagne-soft transition-colors hover:border-champagne sm:px-3.5 sm:text-sm"
          >
            <Shuffle className="h-4 w-4" strokeWidth={1.6} />
            <span className="hidden sm:inline">تجربة عشوائية</span>
          </button>

          <div ref={volumeRef} className="relative">
            <div className="flex items-center gap-0.5 rounded-xl border border-hairline bg-indigo-night/75 p-1">
              <button
                type="button"
                onClick={() => void qamariAudio.togglePlay()}
                aria-label={audio.isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ivory transition-colors hover:bg-[#f5efe6]/[0.08] hover:text-champagne"
              >
                {audio.isBuffering ? (
                  <Loader2 className="h-4 w-4 animate-spin text-champagne" strokeWidth={1.6} />
                ) : audio.isPlaying ? (
                  <Pause className="h-4 w-4" strokeWidth={1.6} />
                ) : (
                  <Play className="h-4 w-4" strokeWidth={1.6} />
                )}
              </button>

              {/* Live playback bars */}
              <div
                aria-hidden="true"
                className="hidden h-3.5 items-end gap-[2.5px] px-1.5 sm:flex"
              >
                {[0, 1, 2].map((bar) => (
                  <span
                    key={bar}
                    className={`w-[2px] rounded-full bg-champagne ${
                      audio.isPlaying && !audio.isMuted
                        ? "audio-bar h-full"
                        : "h-1 opacity-35"
                    }`}
                    style={
                      audio.isPlaying && !audio.isMuted
                        ? { animationDelay: `${bar * 0.24}s` }
                        : undefined
                    }
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => qamariAudio.toggleMute()}
                aria-label={audio.isMuted ? "إلغاء كتم الصوت" : "كتم الصوت"}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:bg-[#f5efe6]/[0.08] hover:text-ivory"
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
                aria-label="مستوى الصوت"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-mist transition-colors hover:bg-[#f5efe6]/[0.08] hover:text-ivory"
              >
                <SlidersHorizontal className="h-4 w-4" strokeWidth={1.6} />
              </button>
            </div>

            {volumeOpen && (
              <div className="absolute end-0 top-13 w-56 rounded-2xl border border-[#f5efe6]/[0.12] bg-[#0b1024]/95 p-4 shadow-2xl backdrop-blur-xl">
                <div className="mb-3 flex items-center justify-between text-xs">
                  <span className="text-[#c8c1d4]">مستوى الصوت</span>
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
                  onChange={(e) => qamariAudio.setVolume(parseFloat(e.target.value))}
                  aria-label="مستوى الصوت"
                  className="qamari-slider w-full"
                />
                {audio.hasError && audio.errorMessageAr && (
                  <div className="mt-3 space-y-2 border-t border-hairline pt-3 text-start">
                    <p className="text-[11px] leading-relaxed text-rose-velvet">
                      {audio.errorMessageAr}
                    </p>
                    <a
                      href={audio.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-hairline-gold bg-surface-elevated px-3 text-xs text-champagne-soft hover:border-champagne"
                    >
                      <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
                      <span>فتح المقطع على يوتيوب</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
