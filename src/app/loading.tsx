import { LunarCrest } from "@/components/ui/LunarCrest";

export default function Loading() {
  return (
    <main
      aria-busy="true"
      aria-label="جاري تحميل المشهد"
      className="flex min-h-dvh w-full flex-col items-center justify-center bg-void px-6 text-center"
    >
      <div className="w-full max-w-sm space-y-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-hairline-gold bg-night/70 shadow-[inset_0_1px_0_rgba(245,239,230,0.08)]">
          <LunarCrest className="h-6 w-6 text-champagne" />
        </div>

        <div className="space-y-3">
          <p className="font-poetic text-xl text-ivory">
            يُفتح هذا العالم الهادئ لكِ...
          </p>
          <div
            aria-hidden="true"
            className="mx-auto flex max-w-[220px] flex-col items-center gap-2 pt-1"
          >
            <div className="h-2 w-full rounded-full bg-ivory/[0.07]" />
            <div className="h-2 w-3/4 rounded-full bg-champagne/[0.12]" />
          </div>
        </div>
      </div>
    </main>
  );
}
