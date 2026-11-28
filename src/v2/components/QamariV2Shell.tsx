"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  Compass,
  ExternalLink,
  Heart,
  Pause,
  Play,
  Shuffle,
  Volume2,
  VolumeX,
  X,
  Youtube,
} from "lucide-react";
import { REFERENCE_STAGES_V2 } from "@/v2/registry/reference-stages";
import { WORLDS_V2 } from "@/v2/registry/worlds-v2";
import { AudioSnapshot, qamariAudio } from "@/lib/audio-engine";
import { LunarCrest } from "@/components/ui/LunarCrest";
import { toArabicDigits } from "@/lib/format-ar";

const StageLoading = () => (
  <div className="flex min-h-dvh w-full items-center justify-center bg-void text-sm text-mist">
    يُفتح المشهد التالي بهدوء...
  </div>
);

const Stage01 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage01EclipseOpening").then(
      (m) => m.Stage01EclipseOpening
    ),
  { loading: StageLoading }
);
const Stage02 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage02BrassAstrolabe").then(
      (m) => m.Stage02BrassAstrolabe
    ),
  { loading: StageLoading }
);
const Stage03 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage03WaxLetterDesk").then(
      (m) => m.Stage03WaxLetterDesk
    ),
  { loading: StageLoading }
);
const Stage04 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage04JasmineGarden").then(
      (m) => m.Stage04JasmineGarden
    ),
  { loading: StageLoading }
);
const Stage05 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage05SilverTide").then(
      (m) => m.Stage05SilverTide
    ),
  { loading: StageLoading }
);
const Stage06 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage06MidnightTrain").then(
      (m) => m.Stage06MidnightTrain
    ),
  { loading: StageLoading }
);
const Stage07 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage07StainedGlass").then(
      (m) => m.Stage07StainedGlass
    ),
  { loading: StageLoading }
);
const Stage08 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage08FrostedMirror").then(
      (m) => m.Stage08FrostedMirror
    ),
  { loading: StageLoading }
);
const Stage09 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage09CelestialHarp").then(
      (m) => m.Stage09CelestialHarp
    ),
  { loading: StageLoading }
);
const Stage10 = dynamic(
  () =>
    import("@/v2/stages/reference/Stage10ConstellationDome").then(
      (m) => m.Stage10ConstellationDome
    ),
  { loading: StageLoading }
);

const STORAGE_KEY_V2 = "qamari_v2_progress_v1";

export function QamariV2Shell() {
  const [stageIdx, setStageIdx] = useState(0);
  const [visitedIds, setVisitedIds] = useState<string[]>([
    REFERENCE_STAGES_V2[0].id,
  ]);
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);
  const [atlasOpen, setAtlasOpen] = useState(false);
  const [playerVisible, setPlayerVisible] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [audio, setAudio] = useState<AudioSnapshot>(() =>
    qamariAudio.getSnapshot()
  );

  // Subscribe to centralized global audio controller
  useEffect(() => qamariAudio.subscribe(setAudio), []);

  // Restore local exploration state (continue where you left off)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY_V2);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          stageIdx?: number;
          visitedIds?: string[];
          favoriteIds?: string[];
        };
        if (
          typeof parsed.stageIdx === "number" &&
          parsed.stageIdx >= 0 &&
          parsed.stageIdx < REFERENCE_STAGES_V2.length
        ) {
          setStageIdx(parsed.stageIdx);
        }
        if (Array.isArray(parsed.visitedIds)) setVisitedIds(parsed.visitedIds);
        if (Array.isArray(parsed.favoriteIds))
          setFavoriteIds(parsed.favoriteIds);
      }
    } catch {
      // Ignore private browsing storage restrictions
    }
  }, []);

  // Persist local exploration state
  useEffect(() => {
    const currentId = REFERENCE_STAGES_V2[stageIdx]?.id;
    if (currentId && !visitedIds.includes(currentId)) {
      setVisitedIds((prev) => [...prev, currentId]);
    }
    try {
      window.localStorage.setItem(
        STORAGE_KEY_V2,
        JSON.stringify({ stageIdx, visitedIds, favoriteIds })
      );
    } catch {
      // Ignore
    }
  }, [stageIdx, visitedIds, favoriteIds]);

  const currentStage = REFERENCE_STAGES_V2[stageIdx] ?? REFERENCE_STAGES_V2[0];
  const isLightStage = currentStage.worldId === "wax-letter-desk";
  const isFav = favoriteIds.includes(currentStage.id);

  const toggleFav = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const goNext = () => {
    setStageIdx((i) => (i + 1) % REFERENCE_STAGES_V2.length);
  };

  const goPrev = () => {
    setStageIdx(
      (i) => (i - 1 + REFERENCE_STAGES_V2.length) % REFERENCE_STAGES_V2.length
    );
  };

  const goRandom = () => {
    const candidates = REFERENCE_STAGES_V2.map((_, i) => i).filter(
      (i) => i !== stageIdx
    );
    const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? 0;
    setStageIdx(pick);
    setAtlasOpen(false);
  };

  const filteredStages = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return REFERENCE_STAGES_V2;
    return REFERENCE_STAGES_V2.filter(
      (s) =>
        s.titleAr.toLowerCase().includes(q) ||
        s.content.headline.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  const stageProps = {
    stage: currentStage,
    onNext: goNext,
    onPrev: goPrev,
    onOpenAtlas: () => setAtlasOpen(true),
  };

  const renderStage = () => {
    switch (currentStage.order) {
      case 1:
        return <Stage01 key={currentStage.id} {...stageProps} />;
      case 2:
        return <Stage02 key={currentStage.id} {...stageProps} />;
      case 3:
        return <Stage03 key={currentStage.id} {...stageProps} />;
      case 4:
        return <Stage04 key={currentStage.id} {...stageProps} />;
      case 5:
        return <Stage05 key={currentStage.id} {...stageProps} />;
      case 6:
        return <Stage06 key={currentStage.id} {...stageProps} />;
      case 7:
        return <Stage07 key={currentStage.id} {...stageProps} />;
      case 8:
        return <Stage08 key={currentStage.id} {...stageProps} />;
      case 9:
        return <Stage09 key={currentStage.id} {...stageProps} />;
      default:
        return <Stage10 key={currentStage.id} {...stageProps} />;
    }
  };

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden">
      {/* Adaptive Top Chrome (switches cleanly for light parchment vs dark worlds) */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-8">
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAtlasOpen(true)}
            aria-label="فتح أطلس عالم قمري الإصدار الثاني"
            className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-3.5 text-xs backdrop-blur-md transition-colors sm:text-sm ${
              isLightStage
                ? "border-[#261c16]/20 bg-[#fbf6ec]/90 text-[#261c16] hover:border-[#8f2d3b]"
                : "border-hairline bg-night/80 text-ivory hover:border-champagne/50"
            }`}
          >
            <LunarCrest
              className={`h-4 w-4 ${
                isLightStage ? "text-[#8f2d3b]" : "text-champagne"
              }`}
            />
            <span className="font-poetic text-base">قمري V2</span>
            <span className="tabular-nums text-xs opacity-75">
              {toArabicDigits(currentStage.order)} / ١٠
            </span>
          </button>

          <button
            type="button"
            onClick={() => toggleFav(currentStage.id)}
            aria-label={isFav ? "إزالة من المفضلة" : "حفظ في المفضلة"}
            aria-pressed={isFav}
            className={`flex h-11 w-11 items-center justify-center rounded-xl border backdrop-blur-md transition-colors ${
              isLightStage
                ? "border-[#261c16]/20 bg-[#fbf6ec]/90 text-[#261c16]"
                : "border-hairline bg-night/80 text-mist hover:text-ivory"
            }`}
          >
            <Heart
              className={`h-4 w-4 ${
                isFav ? "fill-rose-velvet text-rose-velvet" : ""
              }`}
              strokeWidth={1.6}
            />
          </button>
        </div>

        {/* Compliant Audio Controller + Visible Player Drawer Toggle */}
        <div className="pointer-events-auto relative flex items-center gap-1.5">
          <div
            className={`flex items-center gap-0.5 rounded-xl border p-1 backdrop-blur-md ${
              isLightStage
                ? "border-[#261c16]/20 bg-[#fbf6ec]/90 text-[#261c16]"
                : "border-hairline bg-night/80 text-ivory"
            }`}
          >
            <button
              type="button"
              onClick={() => void qamariAudio.togglePlay()}
              aria-label={audio.isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
              className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10"
            >
              {audio.isPlaying ? (
                <Pause className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Play className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>
            <button
              type="button"
              onClick={() => qamariAudio.toggleMute()}
              aria-label={audio.isMuted ? "إلغاء كتم الصوت" : "كتم الصوت"}
              className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10"
            >
              {audio.isMuted ? (
                <VolumeX className="h-4 w-4" strokeWidth={1.6} />
              ) : (
                <Volume2 className="h-4 w-4" strokeWidth={1.6} />
              )}
            </button>
            <button
              type="button"
              onClick={() => setPlayerVisible((v) => !v)}
              aria-expanded={playerVisible}
              aria-label="عرض أو إخفاء مشغل يوتيوب"
              className="flex h-11 w-11 items-center justify-center rounded-lg hover:bg-white/10"
            >
              <Youtube className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          {/* Toggleable Visible YouTube Player Drawer (Policy-Compliant Embed) */}
          {playerVisible && (
            <div className="surface-letter absolute end-0 top-14 w-72 rounded-2xl p-3.5 text-start text-ivory">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="text-champagne">الموسيقى المختارة</span>
                <a
                  href={audio.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-mist hover:text-ivory"
                >
                  <span>يوتيوب</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="overflow-hidden rounded-xl border border-hairline bg-void">
                <iframe
                  title="موسيقى إلى قمري"
                  src="https://www.youtube.com/embed/jNrsUF6t-X8?rel=0&modestbranding=1&loop=1&playlist=jNrsUF6t-X8"
                  className="h-40 w-full"
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 text-xs text-mist">
                <span>مستوى الصوت</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={audio.isMuted ? 0 : audio.volume}
                  onChange={(e) => qamariAudio.setVolume(Number(e.target.value))}
                  aria-label="مستوى الصوت"
                  className="qamari-slider w-32"
                />
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Active Handcrafted V2 Stage */}
      <main>{renderStage()}</main>

      {/* V2 Celestial World Atlas Modal */}
      {atlasOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="أطلس عالم قمري الإصدار الثاني"
          onClick={() => setAtlasOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-void/85 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="surface-letter quiet-scroll max-h-[88dvh] w-full max-w-4xl overflow-y-auto rounded-3xl p-6 text-start text-ivory sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <p className="text-xs text-champagne">
                  QAMARI V2 · المجموعة المرجعية + خريطة الـ ٢٠ عالماً
                </p>
                <h2 className="font-poetic mt-1 text-2xl text-ivory sm:text-3xl">
                  أطلس العوالم والتجارب
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setAtlasOpen(false)}
                aria-label="إغلاق الأطلس"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-hairline text-mist hover:text-ivory"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Search + Random + Stats */}
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="ابحثي في المراحل المرجعية..."
                aria-label="بحث في المراحل"
                className="min-h-11 flex-1 rounded-xl border border-hairline bg-void/70 px-4 text-xs text-ivory placeholder:text-slate-quiet sm:text-sm"
              />
              <button
                type="button"
                onClick={goRandom}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-hairline-gold bg-surface-elevated px-4 text-xs text-champagne-soft hover:border-champagne"
              >
                <Shuffle className="h-4 w-4" />
                <span>تجربة عشوائية</span>
              </button>
              <span className="tabular-nums text-xs text-slate-quiet">
                زرتِ {toArabicDigits(visitedIds.length)} / ١٠ · المفضلة{" "}
                {toArabicDigits(favoriteIds.length)}
              </span>
            </div>

            {/* Completed 10 Handcrafted Reference Stages */}
            <div className="mt-6">
              <h3 className="mb-3 text-xs font-medium text-champagne">
                المجموعة المرجعية المكتملة (١٠ تجارب فريدة بالكامل)
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {filteredStages.map((s) => {
                  const idx = REFERENCE_STAGES_V2.findIndex((x) => x.id === s.id);
                  const active = idx === stageIdx;
                  const visited = visitedIds.includes(s.id);
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setStageIdx(idx);
                        setAtlasOpen(false);
                      }}
                      className={`flex min-h-14 items-center justify-between gap-3 rounded-2xl border p-3.5 text-start transition-colors ${
                        active
                          ? "border-champagne bg-surface-elevated"
                          : "border-hairline bg-night/60 hover:border-champagne/45"
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="font-poetic truncate text-lg text-ivory">
                          {toArabicDigits(s.order)}. {s.titleAr}
                        </p>
                        <p className="truncate text-xs text-slate-quiet">
                          {s.visualEnvironment}
                        </p>
                      </div>
                      <span className="shrink-0 text-xs text-champagne">
                        {active ? "الحالية" : visited ? "زُرت" : "افتحي"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* All 20 Registered Worlds Blueprint */}
            <div className="mt-8 border-t border-hairline pt-6">
              <div className="mb-3 flex items-center justify-between text-xs">
                <span className="font-medium text-champagne">
                  خريطة العوالم العشرين (٢٠ عالماً × ٥٠ تجربة مخططة = ١٠٠٠)
                </span>
                <span className="text-slate-quiet">
                  ١٠ مراحل مرجعية مكتملة · ٩٩٠ مخططة للدفعات القادمة
                </span>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {WORLDS_V2.map((w) => {
                  const builtCount = w.implementedStageIds.length;
                  return (
                    <div
                      key={w.id}
                      className="rounded-xl border p-3 text-xs"
                      style={{
                        borderColor: w.palette.border,
                        backgroundColor: w.palette.surface,
                        color: w.palette.ink,
                      }}
                    >
                      <div className="flex items-center justify-between opacity-80">
                        <span>{w.arabicNumber}</span>
                        <span>
                          {toArabicDigits(builtCount)} / ٥٠
                        </span>
                      </div>
                      <p className="font-poetic mt-1 text-base">{w.nameAr}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
