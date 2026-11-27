import { toBlob } from "html-to-image";
import { ExportScale } from "@/lib/sharing/types";

const blobCache = new Map<string, Blob>();
const MAX_CACHE_ITEMS = 12;

async function waitForAssets(node: HTMLElement): Promise<void> {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if font readiness rejects
    }
  }

  const images = Array.from(node.querySelectorAll("img"));
  await Promise.all(
    images.map(async (img) => {
      if (img.complete && img.naturalWidth > 0) return;
      await new Promise<void>((resolve) => {
        const done = () => resolve();
        img.addEventListener("load", done, { once: true });
        img.addEventListener("error", done, { once: true });
        window.setTimeout(done, 2500);
      });
    })
  );
}

export async function renderNodeToPngBlob(
  node: HTMLElement,
  cacheKey: string,
  scale: ExportScale = 2
): Promise<Blob> {
  const cached = blobCache.get(cacheKey);
  if (cached) return cached;

  await waitForAssets(node);

  const blob = await toBlob(node, {
    pixelRatio: scale,
    cacheBust: true,
    backgroundColor: "#050712",
    skipAutoScale: true,
  });

  if (!blob) {
    throw new Error("تعذّر توليد ملف الصورة.");
  }

  if (blobCache.size >= MAX_CACHE_ITEMS) {
    const firstKey = blobCache.keys().next().value;
    if (firstKey) blobCache.delete(firstKey);
  }
  blobCache.set(cacheKey, blob);
  return blob;
}

export function triggerPngDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename.endsWith(".png") ? filename : `${filename}.png`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}
