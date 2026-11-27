"use client";

import React from "react";
import dynamic from "next/dynamic";
import { BespokePageData } from "@/config/qamari-pages-100";

const StageLoading = () => (
  <div className="flex min-h-dvh w-full items-center justify-center bg-void text-xs text-slate-quiet">
    يُفتح عالم المرحلة لكِ...
  </div>
);

const StagePackA = dynamic(
  () => import("@/components/stages/packs/StagePackA").then((m) => m.StagePackA),
  { loading: StageLoading }
);
const StagePackB = dynamic(
  () => import("@/components/stages/packs/StagePackB").then((m) => m.StagePackB),
  { loading: StageLoading }
);
const StagePackC = dynamic(
  () => import("@/components/stages/packs/StagePackC").then((m) => m.StagePackC),
  { loading: StageLoading }
);
const StagePackD = dynamic(
  () => import("@/components/stages/packs/StagePackD").then((m) => m.StagePackD),
  { loading: StageLoading }
);
const StagePackE = dynamic(
  () => import("@/components/stages/packs/StagePackE").then((m) => m.StagePackE),
  { loading: StageLoading }
);
const StagePackF = dynamic(
  () => import("@/components/stages/packs/StagePackF").then((m) => m.StagePackF),
  { loading: StageLoading }
);
const StagePackG = dynamic(
  () => import("@/components/stages/packs/StagePackG").then((m) => m.StagePackG),
  { loading: StageLoading }
);
const StagePackH = dynamic(
  () => import("@/components/stages/packs/StagePackH").then((m) => m.StagePackH),
  { loading: StageLoading }
);

interface UniqueStageRouterProps {
  page: BespokePageData;
  reducedMotion: boolean;
}

/**
 * Routes every single stage from Stage 8 through Stage 99 to its own lazy-loaded,
 * genuinely unique interactive world & mechanic.
 */
export function UniqueStageRouter({
  page,
  reducedMotion,
}: UniqueStageRouterProps) {
  const n = page.pageNumber;
  if (n <= 19) return <StagePackA key={n} page={page} reducedMotion={reducedMotion} />;
  if (n <= 31) return <StagePackB key={n} page={page} reducedMotion={reducedMotion} />;
  if (n <= 43) return <StagePackC key={n} page={page} reducedMotion={reducedMotion} />;
  if (n <= 55) return <StagePackD key={n} page={page} reducedMotion={reducedMotion} />;
  if (n <= 67) return <StagePackE key={n} page={page} reducedMotion={reducedMotion} />;
  if (n <= 79) return <StagePackF key={n} page={page} reducedMotion={reducedMotion} />;
  if (n <= 91) return <StagePackG key={n} page={page} reducedMotion={reducedMotion} />;
  return <StagePackH key={n} page={page} reducedMotion={reducedMotion} />;
}
