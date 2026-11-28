import fs from "node:fs";
import path from "node:path";

const worldsSrc = fs.readFileSync(
  path.resolve("src/v2/registry/worlds-v2.ts"),
  "utf8"
);
const stagesSrc = fs.readFileSync(
  path.resolve("src/v2/registry/reference-stages.ts"),
  "utf8"
);

const worldIds = [...worldsSrc.matchAll(/id:\s*"([^"]+)"/g)].map((m) => m[1]);
const stageIds = [...stagesSrc.matchAll(/id:\s*"(v2-[^"]+)"/g)].map((m) => m[1]);
const comps = [...stagesSrc.matchAll(/compositionType:\s*"([^"]+)"/g)].map((m) => m[1]);
const mechs = [...stagesSrc.matchAll(/primaryMechanic:\s*"([^"]+)"/g)].map((m) => m[1]);
const narrs = [...stagesSrc.matchAll(/narrativeStructure:\s*"([^"]+)"/g)].map((m) => m[1]);
const anims = [...stagesSrc.matchAll(/animationLanguage:\s*"([^"]+)"/g)].map((m) => m[1]);

const uniq = (arr) => new Set(arr).size;

const checks = [
  ["Worlds registered === 20", worldIds.length === 20 && uniq(worldIds) === 20],
  ["Reference stages === 10", stageIds.length === 10 && uniq(stageIds) === 10],
  ["Unique compositionTypes === 10", uniq(comps) === 10],
  ["Unique primaryMechanics === 10", uniq(mechs) === 10],
  ["Unique narrativeStructures === 10", uniq(narrs) === 10],
  ["Unique animationLanguages === 10", uniq(anims) === 10],
];

let failed = false;
for (const [label, ok] of checks) {
  console.log(`${ok ? "PASS" : "FAIL"}: ${label}`);
  if (!ok) failed = true;
}

if (failed) {
  process.exit(1);
}
console.log("QAMARI V2 REGISTRY UNIQUENESS AUDIT PASSED (0 collisions).");
