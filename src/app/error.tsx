"use client";

import { useEffect } from "react";
import Link from "next/link";
import { LunarCrest } from "@/components/ui/LunarCrest";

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
      <div className="surface-letter max-w-md space-y-6 rounded-2xl p-8">
        <div className="flex items-center justify-center gap-2 text-xs text-champagne">
          <LunarCrest className="h-4 w-4" />
          <span>إلى قمري</span>
        </div>
        <h1 className="arabic-display text-2xl text-ivory">
          حدث عطل عابر في هذا المشهد
        </h1>
        <p className="arabic-prose text-sm text-mist">
          يمكنكِ إعادة المحاولة الآن للعودة إلى الرحلة بسلاسة، أو الرجوع إلى البداية.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-11 items-center justify-center rounded-xl bg-ivory px-6 text-sm font-medium text-void transition-transform duration-200 hover:bg-champagne-soft active:scale-[0.98]"
          >
            إعادة المحاولة
          </button>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center justify-center rounded-xl border border-hairline px-5 text-sm text-mist transition-colors hover:border-champagne/45 hover:text-ivory"
          >
            العودة إلى البداية
          </Link>
        </div>
      </div>
    </main>
  );
}
