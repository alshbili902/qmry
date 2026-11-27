"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft, Heart, Shuffle } from "lucide-react";
import { ExperienceDefinition, WorldDefinition } from "@/universe/types";
import { ENGINE_ARABIC_LABELS } from "@/universe/content-banks";
import { useUniverseState } from "@/context/universe-state-context";
import { UniverseTopNav } from "@/components/universe/UniverseTopNav";
import { toArabicDigits } from "@/lib/format-ar";

interface WorldPortalClientProps {
  world: WorldDefinition;
  experiences: ExperienceDefinition[];
  prevWorldSlug: string | null;
  nextWorldSlug: string | null;
}

export function WorldPortalClient({
  world,
  experiences,
  prevWorldSlug,
  nextWorldSlug,
}: WorldPortalClientProps) {
  const router = useRouter();
  const { toggleFavorite, isFavorite, recentIds } = useUniverseState();
  const [selectedSub, setSelectedSub] = useState<string>("all");

  const visible = useMemo(() => {
    if (selectedSub === "all") return experiences;
    return experiences.filter((e) => e.subcategory === selectedSub);
  }, [experiences, selectedSub]);

  const handleRandomInWorld = () => {
    const pick = experiences[Math.floor(Math.random() * experiences.length)];
    if (pick) router.push(pick.route);
  };

  return (
    <div className="min-h-dvh w-full bg-void text-ivory">
      <UniverseTopNav />

      <main className="mx-auto w-full max-w-6xl px-4 pt-8 pb-24 sm:px-8">
        {/* Breadcrumbs */}
        <nav
          aria-label="مسار التنقل"
          className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-quiet"
        >
          <Link href="/" className="hover:text-ivory">
            إلى قمري
          </Link>
          <span>/</span>
          <Link href="/universe" className="hover:text-ivory">
            كون الألف تجربة
          </Link>
          <span>/</span>
          <span style={{ color: world.theme.accent }}>{world.nameAr}</span>
        </nav>

        {/* World Atmospheric Header */}
        <section
          className="relative overflow-hidden rounded-3xl border p-6 sm:p-10"
          style={{
            borderColor: world.theme.border,
            background: world.theme.backdropGradient,
          }}
        >
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-3 text-start">
              <div className="flex items-center gap-3 text-xs">
                <span
                  className="tabular-nums font-medium"
                  style={{ color: world.theme.accent }}
                >
                  العالم {world.arabicNumber} من ٢٠
                </span>
                <span className="text-slate-quiet">·</span>
                <span className="text-mist">
                  <bdi dir="ltr">{world.nameEn}</bdi>
                </span>
              </div>

              <h1 className="font-poetic text-3xl text-ivory sm:text-5xl">
                {world.nameAr}
              </h1>
              <p className="font-narrative text-sm text-mist sm:text-base">
                {world.descriptionAr}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleRandomInWorld}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-ivory px-5 text-sm font-medium text-void hover:bg-champagne-soft"
              >
                <Shuffle className="h-4 w-4" strokeWidth={1.6} />
                <span>تجربة عشوائية هنا</span>
              </button>

              {experiences[0] && (
                <Link
                  href={experiences[0].route}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border border-hairline-gold bg-[#050712]/60 px-5 text-sm text-ivory hover:border-champagne"
                >
                  <span>ابدئي من الأولى</span>
                  <ChevronLeft className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>

          {/* Subcategory Filter Pills */}
          <div className="mt-7 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedSub("all")}
              className="min-h-10 rounded-xl border px-3.5 text-xs transition-colors"
              style={{
                borderColor:
                  selectedSub === "all"
                    ? world.theme.accent
                    : "rgba(245,239,230,0.12)",
                backgroundColor:
                  selectedSub === "all"
                    ? "rgba(5,7,18,0.75)"
                    : "rgba(5,7,18,0.35)",
                color: selectedSub === "all" ? world.theme.accentSoft : "#c7c0d4",
              }}
            >
              الكل ({toArabicDigits(experiences.length)})
            </button>

            {world.subcategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(sub)}
                className="min-h-10 rounded-xl border px-3.5 text-xs transition-colors"
                style={{
                  borderColor:
                    selectedSub === sub
                      ? world.theme.accent
                      : "rgba(245,239,230,0.12)",
                  backgroundColor:
                    selectedSub === sub
                      ? "rgba(5,7,18,0.75)"
                      : "rgba(5,7,18,0.35)",
                  color:
                    selectedSub === sub ? world.theme.accentSoft : "#c7c0d4",
                }}
              >
                {sub}
              </button>
            ))}
          </div>
        </section>

        {/* 50 Experiences Editorial Index (hairline-divided 2-column layout — eliminates card wall) */}
        <section className="mt-10 grid grid-cols-1 gap-x-8 md:grid-cols-2">
          {visible.map((exp) => {
            const fav = isFavorite(exp.id);
            const visited = recentIds.includes(exp.id);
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
                        style={{ color: world.theme.accent }}
                      >
                        {toArabicDigits(exp.indexInWorld)} / ٥٠
                      </span>
                      <span>·</span>
                      <span>{exp.subcategory}</span>
                      <span>·</span>
                      <span>
                        {ENGINE_ARABIC_LABELS[exp.engine]}
                        {visited ? " · زُرت" : ""}
                      </span>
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
                    aria-label={fav ? "إزالة من المفضلة" : "إضافة للمفضلة"}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-hairline transition-colors hover:border-champagne/45"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        fav ? "fill-rose-velvet text-rose-velvet" : "text-mist"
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
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-medium"
                    style={{ color: world.theme.accentSoft }}
                  >
                    <span>افتحي</span>
                    <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </section>

        {/* Neighboring Worlds Footer */}
        <footer className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-hairline pt-6 text-sm">
          {prevWorldSlug ? (
            <Link
              href={`/world/${prevWorldSlug}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-hairline px-4 text-mist hover:border-champagne/40 hover:text-ivory"
            >
              العالم السابق
            </Link>
          ) : (
            <span />
          )}

          <Link
            href="/universe"
            className="inline-flex min-h-11 items-center rounded-xl border border-hairline px-4 text-mist hover:text-ivory"
          >
            العودة إلى العوالم العشرين
          </Link>

          {nextWorldSlug ? (
            <Link
              href={`/world/${nextWorldSlug}`}
              className="inline-flex min-h-11 items-center rounded-xl border border-hairline-gold bg-indigo-night/80 px-4 text-ivory hover:border-champagne"
            >
              العالم التالي
            </Link>
          ) : (
            <span />
          )}
        </footer>
      </main>
    </div>
  );
}
