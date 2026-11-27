import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getExperienceById } from "@/universe/registry";
import { ExperienceViewClient } from "@/components/universe/ExperienceViewClient";

interface PageProps {
  params: Promise<{ id: string }>;
}

export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const exp = getExperienceById(id);
  if (!exp) {
    return { title: "تجربة غير موجودة | إلى قمري" };
  }
  return {
    title: `${exp.titleAr} · ${exp.worldNameAr} | إلى قمري`,
    description: exp.descriptionAr,
  };
}

export default async function ExperiencePage({ params }: PageProps) {
  const { id } = await params;
  const experience = getExperienceById(id);
  if (!experience) notFound();

  return <ExperienceViewClient experience={experience} />;
}
