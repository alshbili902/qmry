import Link from "next/link";
import { LunarCrest } from "@/components/ui/LunarCrest";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-void px-6 text-center text-ivory">
      <div className="max-w-md space-y-6">
        <LunarCrest className="mx-auto h-10 w-10 text-champagne" />
        <h1 className="font-poetic text-3xl text-ivory sm:text-4xl">
          هذه النجمة غير موجودة في الخريطة
        </h1>
        <p className="font-narrative text-sm text-mist sm:text-base">
          يمكنكِ العودة إلى الفيلم الرئيسي أو تصفح دليل الألف تجربة في عالم قمري.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/universe"
            className="inline-flex min-h-12 items-center rounded-xl bg-ivory px-6 text-sm font-medium text-void hover:bg-champagne-soft"
          >
            أطلس الألف تجربة
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center rounded-xl border border-hairline px-6 text-sm text-mist hover:border-champagne/45 hover:text-ivory"
          >
            العودة إلى البداية
          </Link>
        </div>
      </div>
    </main>
  );
}
