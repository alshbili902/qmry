"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Qamari experience error:", error);
  }, [error]);

  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-void px-6 text-center">
      <div className="max-w-md space-y-6 rounded-2xl border border-hairline bg-night/90 p-8">
        <p className="text-xs text-champagne">إلى قمري</p>
        <h1 className="arabic-display text-2xl text-ivory">حدث عطل عابر في هذا المشهد</h1>
        <p className="arabic-prose text-sm text-mist">
          يمكنكِ إعادة المحاولة الآن للعودة إلى الرحلة بسلاسة.
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ivory px-6 text-sm font-medium text-void transition-colors duration-200 hover:bg-champagne-soft"
        >
          إعادة المحاولة
        </button>
      </div>
    </main>
  );
}
