import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { UNIVERSE_WORLDS } from "@/universe/worlds";
import { getWorldBySlug, getWorldExperiences } from "@/universe/registry";
import { WorldPortalClient } from "@/components/universe/WorldPortalClient";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return UNIVERSE_WORLDS.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const world = getWorldBySlug(slug);
  if (!world) {
    return { title: "عالم غير موجود | إلى قمري" };
  }
  return {
    title: `${world.nameAr} | ${world.nameEn} — إلى قمري`,
    description: world.descriptionAr,
  };
}

export default async function WorldPage({ params }: PageProps) {
  const { slug } = await params;
  const world = getWorldBySlug(slug);
  if (!world) notFound();

  const experiences = getWorldExperiences(world.slug);
  const worldIdx = UNIVERSE_WORLDS.findIndex((w) => w.slug === world.slug);
  const prevWorldSlug = worldIdx > 0 ? UNIVERSE_WORLDS[worldIdx - 1].slug : null;
  const nextWorldSlug =
    worldIdx < UNIVERSE_WORLDS.length - 1
      ? UNIVERSE_WORLDS[worldIdx + 1].slug
      : null;

  return (
    <WorldPortalClient
      world={world}
      experiences={experiences}
      prevWorldSlug={prevWorldSlug}
      nextWorldSlug={nextWorldSlug}
    />
  );
}
