import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resolveSharedContent } from "@/lib/sharing/ShareLinkService";
import { SharedContentRenderer } from "@/components/sharing/SharedContentRenderer";

interface PageProps {
  params: Promise<{ shareId: string }>;
}

export const dynamicParams = true;

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { shareId } = await params;
  const payload = resolveSharedContent(decodeURIComponent(shareId));
  if (!payload || payload.isPrivateMemory) {
    return { title: "محتوى غير متوفر | إلى قمري" };
  }

  return {
    title: `${payload.title} — إلى قمري | TO MY MOON`,
    description: payload.body.slice(0, 155),
    openGraph: {
      title: `${payload.title} — إلى قمري`,
      description: payload.body.slice(0, 155),
      type: "article",
      locale: "ar_SA",
    },
  };
}

export default async function SharedContentPage({ params }: PageProps) {
  const { shareId } = await params;
  const payload = resolveSharedContent(decodeURIComponent(shareId));

  if (!payload || payload.isPrivateMemory) {
    notFound();
  }

  return <SharedContentRenderer payload={payload} />;
}
