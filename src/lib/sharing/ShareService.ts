import { ExportScale, SharePayload } from "@/lib/sharing/types";
import {
  copyPlainTextToClipboard,
  copyPngBlobToClipboard,
} from "@/lib/sharing/ClipboardService";
import {
  renderNodeToPngBlob,
  triggerPngDownload,
} from "@/lib/sharing/ImageExportService";
import {
  formatPlainShareText,
  shareAsNativeLinkOrCopy,
} from "@/lib/sharing/ShareLinkService";

export const ShareService = {
  async saveAsImage(
    node: HTMLElement,
    payload: SharePayload,
    templateId: string,
    scale: ExportScale
  ): Promise<{ ok: boolean; messageAr: string }> {
    try {
      const cacheKey = `${payload.shareId}:${templateId}:${scale}`;
      const blob = await renderNodeToPngBlob(node, cacheKey, scale);
      triggerPngDownload(blob, `qamari-${payload.shareId}.png`);
      return { ok: true, messageAr: "تم حفظ الصورة بجودة عالية بنجاح." };
    } catch {
      return {
        ok: false,
        messageAr: "تعذّر حفظ الصورة حالياً، يرجى المحاولة مرة أخرى.",
      };
    }
  },

  async copyAsImage(
    node: HTMLElement,
    payload: SharePayload,
    templateId: string,
    scale: ExportScale
  ): Promise<{ ok: boolean; usedFallback?: boolean; messageAr: string }> {
    try {
      const cacheKey = `${payload.shareId}:${templateId}:${scale}`;
      const blob = await renderNodeToPngBlob(node, cacheKey, scale);
      return await copyPngBlobToClipboard(blob, () =>
        triggerPngDownload(blob, `qamari-${payload.shareId}.png`)
      );
    } catch {
      return {
        ok: false,
        messageAr: "تعذّر تجهيز الصورة للنسخ حالياً.",
      };
    }
  },

  async copyText(payload: SharePayload) {
    return copyPlainTextToClipboard(formatPlainShareText(payload));
  },

  async shareLink(payload: SharePayload) {
    return shareAsNativeLinkOrCopy(payload);
  },
};
