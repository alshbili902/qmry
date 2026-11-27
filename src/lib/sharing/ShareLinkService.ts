import { qamariConfig } from "@/config/qamari-content";
import { BESPOKE_PAGES_MAP } from "@/config/qamari-pages-100";
import { getExperienceById } from "@/universe/registry";
import { SharePayload } from "@/lib/sharing/types";
import { copyPlainTextToClipboard } from "@/lib/sharing/ClipboardService";

export function buildShareUrl(shareId: string): string {
  const path = `/share/${encodeURIComponent(shareId)}`;
  if (typeof window !== "undefined" && window.location?.origin) {
    return `${window.location.origin}${path}`;
  }
  return path;
}

export function formatPlainShareText(payload: SharePayload): string {
  const parts: string[] = [];
  if (payload.title) parts.push(payload.title);
  if (payload.body) parts.push(payload.body);
  if (payload.closing) parts.push(payload.closing);
  parts.push("— إلى قمري | TO MY MOON");
  return parts.join("\n\n");
}

/**
 * Resolves any stable shareId across the entire QAMARI ecosystem into a complete SharePayload.
 * Supports:
 * - scene-universe, scene-moon, scene-final-gift
 * - story-<chapterId>
 * - letter-<letterId>
 * - garden-<flowerId>
 * - memory-<memoryId> (only if not private/unpublished)
 * - page-<7..99>
 * - exp-<w01-e01..w20-e50>
 */
export function resolveSharedContent(shareId: string): SharePayload | null {
  if (!shareId) return null;

  if (shareId === "scene-universe") {
    const s = qamariConfig.scene01Universe;
    return {
      shareId,
      category: "cosmic",
      sourceScene: "universe",
      eyebrow: s.eyebrow,
      title: s.lineThree,
      body: `${s.lineOne}\n${s.lineTwo}`,
      closing: "من بداية الحكاية — إلى قمري",
      sourceRoute: "/",
    };
  }

  if (shareId === "scene-moon") {
    const s = qamariConfig.scene02Moon;
    return {
      shareId,
      category: "cosmic",
      sourceScene: "moon",
      eyebrow: s.eyebrow,
      title: s.question,
      body: `${s.answerLineOne}\n${s.answerLineTwo}`,
      closing: "لأن بعض الأشياء تنير عتمة الحياة.",
      sourceRoute: "/",
    };
  }

  if (shareId === "scene-final-gift") {
    const s = qamariConfig.scene07FinalGift;
    return {
      shareId,
      category: "finale",
      sourceScene: "final-gift",
      eyebrow: s.eyebrow,
      title: s.finalSalutation,
      body: `${s.finalParagraphs.join("\n\n")}\n\n${s.finalClosingLines.join("\n")}`,
      closing: s.epilogueLine,
      sourceRoute: "/",
    };
  }

  if (shareId.startsWith("story-")) {
    const chapterId = shareId.slice("story-".length);
    const chapter = qamariConfig.scene03Story.chapters.find(
      (c) => c.id === chapterId
    );
    if (!chapter) return null;
    return {
      shareId,
      category: "cosmic",
      sourceScene: "story",
      eyebrow: `${qamariConfig.scene03Story.eyebrow} · ${chapter.numberLabel}`,
      title: chapter.title,
      body: chapter.lines.join("\n"),
      closing: "من فصول حكايتنا — إلى قمري",
      sourceRoute: "/",
    };
  }

  if (shareId.startsWith("letter-")) {
    const letterId = shareId.slice("letter-".length);
    const letter = qamariConfig.scene04Letters.letters.find(
      (l) => l.id === letterId
    );
    if (!letter) return null;
    return {
      shareId,
      category: "letter",
      sourceScene: "letters",
      eyebrow: `رسالة من القلب · ${letter.numberLabel}`,
      title: letter.title,
      body: `${letter.salutation}\n\n${letter.paragraphs.join("\n\n")}`,
      closing: letter.closing,
      sourceRoute: "/",
    };
  }

  if (shareId.startsWith("garden-")) {
    const flowerId = shareId.slice("garden-".length);
    const flower = qamariConfig.scene05Garden.flowers.find(
      (f) => f.id === flowerId
    );
    if (!flower) return null;
    return {
      shareId,
      category: "garden",
      sourceScene: "garden",
      eyebrow: `حديقة الأحلام · ${flower.whisperTitle}`,
      title: flower.name,
      body: flower.message,
      closing: "همسة تفتّحت في ضوء القمر",
      sourceRoute: "/",
    };
  }

  if (shareId.startsWith("memory-")) {
    const memId = shareId.slice("memory-".length);
    const item = qamariConfig.scene06Memories.items.find((m) => m.id === memId);
    if (!item) return null;
    return {
      shareId,
      category: "memory",
      sourceScene: "memories",
      eyebrow: `كون الذكريات · ${item.chapterTag}`,
      title: item.title,
      body: item.caption,
      imageSrc: item.imageSrc,
      imageAlt: item.alt,
      sourceRoute: "/",
    };
  }

  if (shareId.startsWith("page-")) {
    const num = parseInt(shareId.slice("page-".length), 10);
    const page = BESPOKE_PAGES_MAP[num];
    if (!page) return null;
    return {
      shareId,
      sourceScene: page.style,
      eyebrow: page.eyebrow,
      title: page.title,
      body: `${page.mainLine}\n${page.secondLine}`,
      closing: page.whisper,
      sourceRoute: "/",
    };
  }

  if (shareId.startsWith("exp-")) {
    const expId = shareId.slice("exp-".length);
    const exp = getExperienceById(expId);
    if (!exp) return null;
    return {
      shareId,
      sourceScene: exp.engine,
      worldSlug: exp.worldSlug,
      experienceId: exp.id,
      eyebrow: exp.content.eyebrow,
      title: exp.titleAr,
      body: `${exp.content.subline}\n\n${exp.content.paragraphs.join("\n")}`,
      closing: exp.content.closingWhisper,
      imageSrc: exp.engine === "memory-frame" ? exp.backgroundAsset : undefined,
      sourceRoute: exp.route,
    };
  }

  return null;
}

export async function shareAsNativeLinkOrCopy(
  payload: SharePayload
): Promise<{ ok: boolean; messageAr: string }> {
  if (payload.isPrivateMemory) {
    return {
      ok: false,
      messageAr: "هذه الذكرى خاصة ولا يمكن مشاركتها عبر رابط عام.",
    };
  }

  const url = buildShareUrl(payload.shareId);

  if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
    try {
      await navigator.share({
        title: `${payload.title} — إلى قمري`,
        text: payload.body.slice(0, 140),
        url,
      });
      return { ok: true, messageAr: "تمت مشاركة الرابط بنجاح." };
    } catch (err) {
      if ((err as Error)?.name === "AbortError") {
        return { ok: false, messageAr: "تم إلغاء المشاركة." };
      }
      // Fall through to copy link
    }
  }

  const copied = await copyPlainTextToClipboard(url);
  return copied.ok
    ? { ok: true, messageAr: "تم نسخ رابط المشاركة إلى الحافظة." }
    : { ok: false, messageAr: "تعذّر نسخ الرابط في هذا المتصفح." };
}
