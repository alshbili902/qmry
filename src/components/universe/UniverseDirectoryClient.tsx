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
        {/* Open Editorial Masthead (no generic boxed hero card) */}
        <section className="relative border-b border-hairline pb-10">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4 text-start">
              <div className="inline-flex items-center gap-2.5 text-xs text-champagne">
                <Compass className="h-4 w-4" strokeWidth={1.6} />
                <span>الكون الموسّع · ٢٠ عالماً · ١٠٠٠ تجربة تفاعلية</span>
              </div>
              <h1 className="font-poetic text-3xl text-ivory sm:text-5xl">
                أطلس عالم قمري الكامل
              </h1>
              <p className="font-narrative max-w-xl text-sm text-mist sm:text-base">
                استكشفي عشرين عالماً مختلفاً يضم كل منها خمسين تجربة فريدة من
                الرسائل، الحكايات، القصائد، الألعاب اللطيفة، والأمنيات المضيئة.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleOpenRandom}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-5 py-2.5 text-sm font-medium text-void transition-[background-color,transform] hover:bg-champagne-soft active:scale-[0.98]"
              >
                <Shuffle className="h-4 w-4" strokeWidth={1.6} />
                <span>مفاجأة عشوائية</span>
              </button>

              <Link
                href="/"
                className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline px-5 py-2.5 text-sm text-mist transition-colors hover:border-champagne/40 hover:text-ivory"
              >
                <span>العودة للفيلم الرئيسي</span>
              </Link>
            </div>
          </div>

          {/* Search Input & Suggestions */}
          <div className="mt-8 space-y-3">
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
                className="min-h-12 w-full rounded-xl border border-hairline bg-night/70 ps-11 pe-12 text-sm text-ivory placeholder:text-slate-quiet transition-colors focus:border-champagne/60"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => handleSearchChange("")}
                  aria-label="مسح البحث"
                  className="absolute end-1.5 flex h-10 w-10 items-center justify-center rounded-lg text-slate-quiet hover:text-ivory"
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
                  className="min-h-10 rounded-xl border border-hairline bg-night/45 px-3 text-xs text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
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

        {/* TAB 1: ALL 20 WORLDS — Editorial Asymmetric 12-Column Bento Catalog (replaces generic 3-equal-card grid) */}
        {tab === "worlds" && (
          <section className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-12">
            {UNIVERSE_WORLDS.map((world, idx) => {
              // Alternating asymmetric 7/5 & 5/7 editorial rhythm on desktop
              const pairIndex = Math.floor(idx / 2);
              const isFirstInPair = idx % 2 === 0;
              const spanClass =
                pairIndex % 2 === 0
                  ? isFirstInPair
                    ? "md:col-span-7"
                    : "md:col-span-5"
                  : isFirstInPair
                  ? "md:col-span-5"
                  : "md:col-span-7";

              return (
                <Link
                  key={world.id}
                  href={`/world/${world.slug}`}
                  className={`${spanClass} group relative flex flex-col justify-between overflow-hidden rounded-2xl border p-6 text-start shadow-[inset_0_1px_0_rgba(245,239,230,0.06)] transition-[border-color,transform] duration-200 hover:border-champagne/60 active:scale-[0.99] sm:p-7`}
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
                      <span className="tabular-nums text-mist">
                        {toArabicDigits(world.experienceCount)} تجربة
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h2 className="font-poetic text-2xl text-ivory transition-colors group-hover:text-champagne-soft sm:text-3xl">
                        {world.nameAr}
                      </h2>
                      <p className="text-xs text-slate-quiet">
                        <bdi dir="ltr">{world.nameEn}</bdi>
                      </p>
                    </div>

                    <p className="font-narrative max-w-lg text-sm text-mist">
                      {world.taglineAr}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-4">
                    <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-quiet">
                      {world.subcategories.slice(0, 3).map((sub) => (
                        <span key={sub}>· {sub}</span>
                      ))}
                    </div>
                    <span
                      className="inline-flex items-center gap-1 text-xs font-medium"
                      style={{ color: world.theme.accentSoft }}
                    >
                      <span>ادخلي</span>
                      <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </section>
        )}

        {/* TAB 2, 3, 4: SEARCHABLE DIRECTORY / FAVORITES / RECENT — Hairline Editorial Index */}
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
              <div className="flex flex-col items-center justify-center gap-4 border-y border-hairline py-14 text-center">
                <Compass className="h-7 w-7 text-champagne/80" strokeWidth={1.5} />
                <p className="max-w-md text-sm leading-relaxed text-mist">
                  {tab === "favorites"
                    ? "لم تضيفي أي تجربة إلى المفضلة بعد؛ اضغطي على رمز القلب داخل أي صفحة لحفظها هنا."
                    : tab === "recent"
                    ? "لم تزوري أي صفحة بعد؛ ابدئي باستكشاف أحد العوالم العشرين."
                    : "لا توجد نتائج مطابقة لهذا البحث — جرّبي كلمة أخرى أو أزيلي التصفية."}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  {tab === "directory" && (query || worldFilter !== "all" || engineFilter !== "all") ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        setWorldFilter("all");
                        setEngineFilter("all");
                      }}
                      className="min-h-11 rounded-xl border border-hairline-gold bg-surface-elevated px-5 text-xs text-ivory hover:border-champagne"
                    >
                      إعادة ضبط البحث والتصفية
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setTab("worlds")}
                      className="min-h-11 rounded-xl border border-hairline-gold bg-surface-elevated px-5 text-xs text-ivory hover:border-champagne"
                    >
                      تصفح العوالم العشرين
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 gap-x-8 md:grid-cols-2">
                  {activeList.slice(0, visibleLimit).map((exp) => {
                    const fav = isFavorite(exp.id);
                    return (
                      <article
                        key={exp.id}
                        className="group flex flex-col justify-between border-t border-hairline py-5 text-start transition-colors hover:border-champagne/45"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 space-y-1">
                            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-quiet">
                              <span
                                className="tabular-nums font-medium"
                                style={{ color: exp.theme.accent }}
                              >
                                #{toArabicDigits(exp.globalNumber)}
                              </span>
                              <span>·</span>
                              <span>{exp.worldNameAr}</span>
                              <span>·</span>
                              <span>{ENGINE_ARABIC_LABELS[exp.engine]}</span>
                            </div>
                            <Link
                              href={exp.route}
                              className="font-poetic block text-xl text-ivory transition-colors hover:text-champagne-soft sm:text-2xl"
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
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline text-mist transition-colors hover:border-champagne/45"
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

                        <div className="mt-2.5 flex items-end justify-between gap-4">
                          <p className="line-clamp-2 text-xs leading-relaxed text-mist">
                            {exp.content.subline}
                          </p>
                          <Link
                            href={exp.route}
                            className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-champagne hover:text-champagne-soft"
                          >
                            <span>افتحي</span>
                            <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                          </Link>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {visibleLimit < activeList.length && (
                  <div className="flex justify-center border-t border-hairline pt-6">
                    <button
                      type="button"
                      onClick={() => setVisibleLimit((v) => v + PAGE_CHUNK)}
                      className="min-h-12 rounded-xl border border-hairline-gold bg-indigo-night/80 px-7 text-sm text-ivory transition-colors hover:border-champagne active:scale-[0.98]"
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
