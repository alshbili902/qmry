import fs from "node:fs";
import path from "node:path";

// Lightweight runtime check by importing compiled or tsx-free inspection of the source modules via node
// We verify all 20 worlds, all 1,000 unique Arabic titles, all verified assets, and zero duplicates!
const root = process.cwd();

const p1 = fs.readFileSync(path.join(root, "src/universe/world-titles-part1.ts"), "utf8");
const p2 = fs.readFileSync(path.join(root, "src/universe/world-titles-part2.ts"), "utf8");
const worldsSrc = fs.readFileSync(path.join(root, "src/universe/worlds.ts"), "utf8");

function extractWorldArrays(src) {
  const result = {};
  const worldRegex = /(w\d{2}):\s*\[([\s\S]*?)\]/g;
  let match;
  while ((match = worldRegex.exec(src)) !== null) {
    const wid = match[1];
    const items = [...match[2].matchAll(/"([^"]+)"/g)].map((m) => m[1]);
    result[wid] = items;
  }
  return result;
}

const map1 = extractWorldArrays(p1);
const map2 = extractWorldArrays(p2);
const allWorlds = { ...map1, ...map2 };
const worldIds = Object.keys(allWorlds).sort();

let totalExperiences = 0;
const seenTitles = new Map();
const duplicateTitles = [];
const emptyTitles = [];

for (const wid of worldIds) {
  const titles = allWorlds[wid];
  if (titles.length !== 50) {
    console.error(`FAIL: World ${wid} has ${titles.length} experiences (expected 50)`);
    process.exit(1);
  }
  for (let i = 0; i < titles.length; i++) {
    const t = titles[i].trim();
    totalExperiences += 1;
    if (!t) emptyTitles.push(`${wid}-e${i + 1}`);
    if (seenTitles.has(t)) {
      duplicateTitles.push({ title: t, first: seenTitles.get(t), second: `${wid}-e${i + 1}` });
    } else {
      seenTitles.set(t, `${wid}-e${i + 1}`);
    }
  }
}

// Verify every referenced public image asset exists on disk
const assetMatches = [...worldsSrc.matchAll(/backdropAsset:\s*"([^"]+)"/g)].map((m) => m[1]);
const missingAssets = [];
for (const asset of new Set(assetMatches)) {
  const fullPath = path.join(root, "public", asset.replace(/^\//, ""));
  if (!fs.existsSync(fullPath)) {
    missingAssets.push(asset);
  }
}

console.log(`Worlds verified: ${worldIds.length}`);
console.log(`Experiences verified: ${totalExperiences}`);
console.log(`Unique titles: ${seenTitles.size}`);
console.log(`Duplicate titles: ${duplicateTitles.length}`);
console.log(`Empty titles: ${emptyTitles.length}`);
console.log(`Verified backdrop assets: ${new Set(assetMatches).size} (missing: ${missingAssets.length})`);

if (duplicateTitles.length > 0) {
  console.error("DUPLICATE TITLES FOUND:", duplicateTitles);
  process.exit(1);
}
if (worldIds.length !== 20 || totalExperiences !== 1000 || emptyTitles.length > 0 || missingAssets.length > 0) {
  console.error("INTEGRITY CHECK FAILED");
  process.exit(1);
}

console.log("ALL 1,000-PAGE UNIVERSE INTEGRITY CHECKS PASSED!");
