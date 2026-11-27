const base = "http://127.0.0.1:3001";

const cases = [
  { id: "scene-moon", expectedCategory: "الكون والقمر" },
  { id: "garden-rose-serenity", expectedCategory: "حديقة الأحلام" },
  { id: "letter-small-letter", expectedCategory: "رسالة من القلب" },
  { id: "memory-memory-frame-1", expectedCategory: "إطار ذكرى" },
  { id: "exp-w12-e01", expectedCategory: "أحلام وأمنيات" },
  { id: "scene-final-gift", expectedCategory: "المفاجأة الختامية" },
  { id: "story-chapter-world", expectedCategory: "الكون والقمر" },
  { id: "page-15", expectedCategory: "الكون والقمر" },
  { id: "exp-w20-e50", expectedCategory: "المفاجأة الختامية" },
];

let ok = 0;
let fail = 0;

for (const c of cases) {
  const res = await fetch(`${base}/share/${c.id}`);
  const html = await res.text();
  const hasRtl = html.includes('dir="rtl"');
  const hasOg = html.includes('property="og:title"');
  const hasCat = html.includes(c.expectedCategory);
  if (res.status === 200 && hasRtl && hasOg && hasCat) {
    ok++;
  } else {
    fail++;
    console.error("FAIL:", c.id, { status: res.status, hasRtl, hasOg, hasCat });
  }
}

console.log(`Share routes verified: ${cases.length} | Passed (200 + RTL + OG + Scene Category): ${ok} | Failed: ${fail}`);
if (fail > 0) process.exit(1);
