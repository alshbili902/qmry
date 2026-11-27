export interface ClipboardResult {
  ok: boolean;
  usedFallback?: boolean;
  messageAr: string;
}

export async function copyPlainTextToClipboard(
  text: string
): Promise<ClipboardResult> {
  if (typeof window === "undefined") {
    return { ok: false, messageAr: "تعذّر النسخ في هذه البيئة." };
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return { ok: true, messageAr: "تم نسخ النص بنجاح." };
    }
  } catch {
    // Fall through to execCommand fallback
  }

  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "-9999px";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const copied = document.execCommand("copy");
    document.body.removeChild(textarea);

    if (copied) {
      return { ok: true, usedFallback: true, messageAr: "تم نسخ النص بنجاح." };
    }
    return { ok: false, messageAr: "لم يسمح المتصفح بنسخ النص تلقائياً." };
  } catch {
    return { ok: false, messageAr: "تعذّر نسخ النص في هذا المتصفح." };
  }
}

export function isImageClipboardSupported(): boolean {
  if (typeof window === "undefined") return false;
  return Boolean(
    window.isSecureContext &&
      navigator.clipboard &&
      typeof navigator.clipboard.write === "function" &&
      typeof window.ClipboardItem !== "undefined"
  );
}

export async function copyPngBlobToClipboard(
  blob: Blob,
  fallbackDownloadFn?: () => void
): Promise<ClipboardResult> {
  if (!isImageClipboardSupported()) {
    if (fallbackDownloadFn) {
      fallbackDownloadFn();
      return {
        ok: true,
        usedFallback: true,
        messageAr:
          "المتصفح لا يدعم نسخ الصور للحافظة مباشرة؛ تم حفظ الصورة على جهازكِ بدلاً من ذلك.",
      };
    }
    return {
      ok: false,
      messageAr: "نسخ الصور مباشرة غير مدعوم في هذا المتصفح.",
    };
  }

  try {
    const item = new window.ClipboardItem({ "image/png": blob });
    await navigator.clipboard.write([item]);
    return { ok: true, messageAr: "تم نسخ الصورة إلى الحافظة بنجاح." };
  } catch {
    // Handles iOS Safari user-gesture / permission restrictions gracefully
    if (fallbackDownloadFn) {
      fallbackDownloadFn();
      return {
        ok: true,
        usedFallback: true,
        messageAr:
          "تعذّر نسخ الصورة للحافظة في هذا المتصفح؛ تم تنزيل الصورة تلقائياً.",
      };
    }
    return {
      ok: false,
      messageAr: "لم يسمح المتصفح بنسخ الصورة إلى الحافظة.",
    };
  }
}
