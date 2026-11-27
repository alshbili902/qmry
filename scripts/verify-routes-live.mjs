const base = "http://127.0.0.1:3001";
const worlds = [
  "main-universe",
  "romantic-letters",
  "love-stories",
  "cosmic-sky",
  "dream-garden",
  "memory-world",
  "qamari-surprises",
  "secret-box",
  "poetry-for-qamari",
  "music-of-love",
  "moonlit-nights",
  "our-wishes",
  "thousand-reasons",
  "unforgettable-moments",
  "love-games",
  "world-of-questions",
  "future-letters",
  "surprise-galaxy",
  "fantasy-worlds",
  "eternal-finale",
];

const routes = ["/", "/universe", ...worlds.map((s) => `/world/${s}`)];
for (let w = 1; w <= 20; w++) {
  const p = w < 10 ? `0${w}` : `${w}`;
  routes.push(
    `/experience/w${p}-e01`,
    `/experience/w${p}-e25`,
    `/experience/w${p}-e50`
  );
}

let ok = 0;
let fail = 0;

for (const r of routes) {
  const res = await fetch(base + r);
  const html = await res.text();
  if (res.status === 200 && html.includes('dir="rtl"') && html.length > 1000) {
    ok++;
  } else {
    fail++;
    console.error("FAIL:", r, res.status, html.length);
  }
}

const notFound = await fetch(`${base}/experience/w99-e99`);
console.log(
  `Live routes tested: ${routes.length} | HTTP 200 RTL OK: ${ok} | Failed: ${fail} | Invalid route status: ${notFound.status}`
);

if (fail > 0 || notFound.status !== 404) {
  process.exit(1);
}
