"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Clock,
  Compass,
  Heart,
  Search,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import { UNIVERSE_WORLDS } from "@/universe/worlds";
import {
  ALL_EXPERIENCES,
  EXPERIENCES_BY_ID,
  getRandomExperience,
  searchExperiences,
} from "@/universe/registry";
import {
  ENGINE_ARABIC_LABELS,
  SEARCH_SUGGESTIONS,
} from "@/universe/content-banks";
import { ExperienceEngineType } from "@/universe/types";
import { useUniverseState } from "@/context/universe-state-context";
import { UniverseTopNav } from "@/components/universe/UniverseTopNav";
import { toArabicDigits } from "@/lib/format-ar";

type TabMode = "worlds" | "directory" | "favorites" | "recent";

const PAGE_CHUNK = 48;

export function UniverseDirectoryClient() {
  const router = useRouter();
  const { favorites, recentIds, toggleFavorite, isFavorite } =
    useUniverseState();

  const [tab, setTab] = useState<TabMode>("worlds");
  const [query, setQuery] = useState("");
  const [worldFilter, setWorldFilter] = useState<string>("all");
  const [engineFilter, setEngineFilter] = useState<
    ExperienceEngineType | "all"
  >("all");
  const [visibleLimit, setVisibleLimit] = useState(PAGE_CHUNK);

  const filteredExperiences = useMemo(() => {
    return searchExperiences({
      query,
      worldSlug: worldFilter,
      engine: engineFilter,
    });
  }, [query, worldFilter, engineFilter]);

  const activeList = useMemo(() => {
    if (tab === "favorites") {
      return favorites
        .map((id) => EXPERIENCES_BY_ID[id])
        .filter((e): e is NonNullable<typeof e> => Boolean(e));
    }
    if (tab === "recent") {
      return recentIds
        .map((id) => EXPERIENCES_BY_ID[id])
        .filter((e): e is NonNullable<typeof e> => Boolean(e));
    }
    return filteredExperiences;
  }, [tab, favorites, recentIds, filteredExperiences]);

  const handleSearchChange = (value: string) => {
    setQuery(value);
    setVisibleLimit(PAGE_CHUNK);
    if (value.trim() && tab === "worlds") {
      setTab("directory");
    }
  };

  const handleOpenRandom = () => {
    const pick = getRandomExperience();
    router.push(pick.route);
  };

  return (
    <div className="min-h-dvh w-full bg-void text-ivory">
      <UniverseTopNav />

      <main className="mx-auto w-full max-w-6xl px-4 pt-10 pb-24 sm:px-8">
        {/* Hero Header */}
        <section className="relative overflow-hidden rounded-3xl border border-hairline-gold bg-indigo-night/75 p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-65"
            style={{
              background:
                "radial-gradient(ellipse 75% 65% at 22% 24%, rgba(56, 48, 108, 0.52) 0%, rgba(11, 16, 36, 0.9) 58%, #050712 100%)",
            }}
          />

          <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3 text-start">
              <div className="inline-flex items-center gap-2 text-xs text-champagne">
                <Compass className="h-4 w-4" strokeWidth={1.6} />
                <span>الكون الموسّع · ٢٠ عالماً · ١٠٠٠ تجربة تفاعلية</span>
              </div>
              <h1 className="font-poetic text-3xl text-ivory sm:text-5xl">
                أطلس عالم قمري الكامل
              </h1>
              <p className="font-narrative text-sm text-mist sm:text-base">
                استكشفي عشرين عالماً مختلفاً يضم كل منها خمسين تجربة فريدة من
                الرسائل، الحكايات، القصائد، الألعاب اللطيفة، والأمنيات المضيئة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleOpenRandom}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-5 py-2.5 text-sm font-medium text-void transition-colors hover:bg-champagne-soft"
              >
                <Shuffle className="h-4 w-4" strokeWidth={1.6} />
                <span>مفاجأة عشوائية</span>
              </button>

              <Link
                href="/"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline bg-void/60 px-5 py-2.5 text-sm text-mist transition-colors hover:border-champagne/40 hover:text-ivory"
              >
                <span>العودة للفيلم الرئيسي</span>
              </Link>
            </div>
          </div>

          {/* Search Input & Suggestions */}
          <div className="relative z-10 mt-8 space-y-3">
            <div className="relative flex items-center">
              <Search
                className="pointer-events-none absolute start-4 h-4 w-4 text-slate-quiet"
                strokeWidth={1.6}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="ابحثي بين ١٠٠٠ تجربة (مثل: قمر، رسالة، قصيدة، لعبة، أمنية، المستقبل...)"
                aria-label="بحث في دليل الألف تجربة"
                className="min-h-12 w-full rounded-xl border border-hairline bg-[#050712]/80 ps-11 pe-11 text-sm text-ivory placeholder:text-slate-quiet focus:border-champagne/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="مسح البحث"
                  className="absolute end-2 flex h-9 w-9 items-center justify-center rounded-lg text-slate-quiet hover:text-ivory"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-quiet">اقتراحات البحث:</span>
              {SEARCH_SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleSearchChange(term)}
                  className="min-h-8 rounded-lg border border-hairline bg-[#050712]/60 px-3 text-xs text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Navigation Tabs */}
        <div
          role="tablist"
          aria-label="أقسام الدليل"
          className="mt-8 flex flex-wrap items-center gap-2 border-b border-hairline pb-4"
        >
          {[
            {
              id: "worlds" as const,
              label: `العوالم العشرون (${toArabicDigits(UNIVERSE_WORLDS.length)})`,
              icon: Compass,
            },
            {
              id: "directory" as const,
              label: `كل التجارب (${toArabicDigits(filteredExperiences.length)})`,
              icon: Sparkles,
            },
            {
              id: "favorites" as const,
              label: `المفضلة (${toArabicDigits(favorites.length)})`,
              icon: Heart,
            },
            {
              id: "recent" as const,
              label: `زرتِها مؤخراً (${toArabicDigits(recentIds.length)})`,
              icon: Clock,
            },
          ].map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-xl border px-4 text-xs transition-colors sm:text-sm ${
                  active
                    ? "border-champagne/60 bg-surface-elevated text-ivory"
                    : "border-hairline bg-indigo-night/45 text-mist hover:border-champagne/30 hover:text-ivory"
                }`}
              >
                <Icon className="h-4 w-4 text-champagne" strokeWidth={1.6} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: ALL 20 WORLDS */}
        {tab === "worlds" && (
          <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {UNIVERSE_WORLDS.map((world) => (
              <Link
                key={world.id}
                href={`/world/${world.slug}`}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-start transition-colors hover:border-champagne/60"
                style={{
                  borderColor: world.theme.border,
                  background: world.theme.backdropGradient,
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span
                      className="tabular-nums font-medium"
                      style={{ color: world.theme.accent }}
                    >
                      العالم {world.arabicNumber}
                    </span>
                    <span className="rounded-lg border border-hairline bg-[#050712]/60 px-2.5 py-0.5 text-mist">
                      {toArabicDigits(world.experienceCount)} تجربة
                    </span>
                  </div>

                  <h2 className="font-poetic text-2xl text-ivory transition-colors group-hover:text-champagne-soft">
                    {world.nameAr}
                  </h2>
                  <p className="text-xs text-slate-quiet">
                    <bdi dir="ltr">{world.nameEn}</bdi>
                  </p>
                  <p className="font-narrative text-sm text-mist">
                    {world.taglineAr}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {world.subcategories.slice(0, 3).map((sub) => (
                      <span
                        key={sub}
                        className="rounded-md bg-[#050712]/55 px-2 py-0.5 text-[11px] text-mist"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>
                  <span
                    className="inline-flex items-center gap-1 text-xs"
                    style={{ color: world.theme.accentSoft }}
                  >
                    <span>ادخلي</span>
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </section>
        )}

        {/* TAB 2, 3, 4: SEARCHABLE DIRECTORY / FAVORITES / RECENT */}
        {tab !== "worlds" && (
          <section className="mt-6 space-y-6">
            {tab === "directory" && (
              <div className="flex flex-wrap items-center gap-3">
                <select
                  aria-label="تصفية حسب العالم"
                  value={worldFilter}
                  onChange={(e) => {
                    setWorldFilter(e.target.value);
                    setVisibleLimit(PAGE_CHUNK);
                  }}
                  className="min-h-11 rounded-xl border border-hairline bg-indigo-night/80 px-3.5 text-xs text-ivory sm:text-sm"
                >
                  <option value="all">جميع العوالم (٢٠ عالماً)</option>
                  {UNIVERSE_WORLDS.map((w) => (
                    <option key={w.id} value={w.slug}>
                      {w.arabicNumber} · {w.nameAr}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="تصفية حسب نوع التفاعل"
                  value={engineFilter}
                  onChange={(e) => {
                    setEngineFilter(
                      e.target.value as ExperienceEngineType | "all"
                    );
                    setVisibleLimit(PAGE_CHUNK);
                  }}
                  className="min-h-11 rounded-xl border border-hairline bg-indigo-night/80 px-3.5 text-xs text-ivory sm:text-sm"
                >
                  <option value="all">جميع أنواع التفاعل (٢٠ نمطاً)</option>
                  {Object.entries(ENGINE_ARABIC_LABELS).map(([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>

                <span className="ms-auto tabular-nums text-xs text-slate-quiet">
                  النتائج: {toArabicDigits(activeList.length)} من{" "}
                  {toArabicDigits(ALL_EXPERIENCES.length)}
                </span>
              </div>
            )}

            {activeList.length === 0 ? (
              <div className="rounded-2xl border border-hairline bg-indigo-night/50 p-10 text-center text-sm text-mist">
                {tab === "favorites"
                  ? "لم تضيفي أي تجربة إلى المفضلة بعد؛ اضغطي على رمز القلب داخل أي صفحة لحفظها هنا."
                  : tab === "recent"
                  ? "لم تزوري أي صفحة بعد؛ ابدئي باستكشاف أحد العوالم العشرين."
                  : "لا توجد نتائج مطابقة لهذا البحث — جرّبي كلمة أخرى أو أزيلي التصفية."}
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {activeList.slice(0, visibleLimit).map((exp) => {
                    const fav = isFavorite(exp.id);
                    return (
                      <div
                        key={exp.id}
                        className="group relative flex flex-col justify-between rounded-2xl border border-hairline bg-indigo-night/65 p-5 text-start transition-colors hover:border-champagne/45"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-xs text-slate-quiet">
                              <span
                                className="tabular-nums"
                                style={{ color: exp.theme.accent }}
                              >
                                #{toArabicDigits(exp.globalNumber)}
                              </span>
                              <span>·</span>
                              <span>{exp.worldNameAr}</span>
                            </div>
                            <Link
                              href={exp.route}
                              className="font-poetic block text-xl text-ivory transition-colors hover:text-champagne-soft"
                            >
                              {exp.titleAr}
                            </Link>
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleFavorite(exp.id)}
                            aria-label={
                              fav ? "إزالة من المفضلة" : "إضافة للمفضلة"
                            }
                            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-hairline text-mist transition-colors hover:border-champagne/45"
                          >
                            <Heart
                              className={`h-4 w-4 ${
                                fav
                                  ? "fill-rose-velvet text-rose-velvet"
                                  : "text-mist"
                              }`}
                              strokeWidth={1.6}
                            />
                          </button>
                        </div>

                        <p className="mt-2 line-clamp-2 text-xs text-mist">
                          {exp.content.subline}
                        </p>

                        <div className="mt-4 flex items-center justify-between border-t border-hairline pt-3 text-xs">
                          <span className="text-slate-quiet">
                            {ENGINE_ARABIC_LABELS[exp.engine]}
                          </span>
                          <Link
                            href={exp.route}
                            className="inline-flex items-center gap-1 text-champagne hover:text-champagne-soft"
                          >
                            <span>افتحي</span>
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </Link>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {visibleLimit < activeList.length && (
                  <div className="flex justify-center pt-4">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((v) => v + PAGE_CHUNK)}
                      className="min-h-12 rounded-xl border border-hairline-gold bg-indigo-night/80 px-7 text-sm text-ivory transition-colors hover:border-champagne"
                    >
                      عرض المزيد ({toArabicDigits(activeList.length - visibleLimit)}{" "}
                      متبقية)
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
