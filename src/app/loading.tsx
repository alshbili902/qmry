export default function Loading() {
  return (
    <main className="flex min-h-dvh w-full flex-col items-center justify-center bg-void px-6 text-center">
      <div className="h-10 w-10 rounded-full border border-champagne/30 border-t-champagne animate-spin" />
      <p className="mt-6 text-sm text-mist">يُفتح هذا العالم الهادئ لكِ...</p>
    </main>
  );
}
