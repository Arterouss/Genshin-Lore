const fs = require("fs");
const path = require("path");
const gdb = require("genshin-db");

const DB_DIR = path.join(__dirname, "..", "src", "data", "database");

function slugify(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// 1. Generate Artifacts JSON (all 63 sets with 5-piece lore)
console.log("Generating artifacts.json...");
const artifactNames = gdb.artifacts("names", { matchCategories: true });
const artifacts = [];

for (const enName of artifactNames) {
  const idData = gdb.artifacts(enName, { resultLanguage: "Indonesian" });
  const enData = gdb.artifacts(enName, { resultLanguage: "English" });
  if (!idData) continue;

  const imgs = idData.images || enData?.images || {};
  const maxRarity = Math.max(...(idData.rarityList || [4]));
  const minRarity = Math.min(...(idData.rarityList || [4]));

  const buildPiece = (key, slotLabel) => {
    const p = idData[key];
    const pEn = enData?.[key];
    if (!p) return null;
    const fname = imgs[`filename_${key}`] || "";
    return {
      slot: key,
      slotLabel,
      name: p.name || pEn?.name || "",
      relicText: p.relicText || slotLabel,
      description: p.description || pEn?.description || "",
      story: p.story || pEn?.story || "",
      iconUrl: fname
        ? `https://gi.yatta.moe/assets/UI/reliquary/${fname}.png`
        : "",
    };
  };

  const pieces = [
    buildPiece("flower", "Flower of Life"),
    buildPiece("plume", "Plume of Death"),
    buildPiece("sands", "Sands of Eon"),
    buildPiece("goblet", "Goblet of Eonothem"),
    buildPiece("circlet", "Circlet of Logos"),
  ].filter(Boolean);

  const mainFilename =
    imgs.filename_flower ||
    imgs.filename_circlet ||
    imgs.filename_plume ||
    "UI_RelicIcon_15006_4";

  artifacts.push({
    id: slugify(enData?.name || idData.name),
    name: idData.name,
    nameEn: enData?.name || idData.name,
    rarityList: idData.rarityList || [maxRarity],
    maxRarity,
    minRarity,
    effect1Pc: idData.effect1Pc || undefined,
    effect2Pc: idData.effect2Pc || undefined,
    effect4Pc: idData.effect4Pc || undefined,
    iconUrl: `https://gi.yatta.moe/assets/UI/reliquary/${mainFilename}.png`,
    pieces,
  });
}

artifacts.sort((a, b) => b.maxRarity - a.maxRarity || a.name.localeCompare(b.name));
fs.writeFileSync(
  path.join(DB_DIR, "artifacts.json"),
  JSON.stringify(artifacts, null, 2),
  "utf-8"
);
console.log(`Saved ${artifacts.length} artifact sets to artifacts.json`);

// 2. Generate Bosses JSON (Weekly Bosses & World Bosses with Indonesian lore)
console.log("Generating bosses.json...");
const enemyNames = gdb.enemies("names", { matchCategories: true });
const WEEKLY_BOSS_KEYWORDS = [
  "dvalin",
  "stormterror",
  "andrius",
  "boreas",
  "childe",
  "tartaglia",
  "azhdaha",
  "signora",
  "narukami",
  "magatsu",
  "shogun",
  "shouki",
  "scaramouche",
  "apep",
  "narwhal",
  "knave",
  "arlecchino",
  "gosoythoth",
  "lord of eroded",
  "game before the gate",
  "chess",
];

const bosses = [];
for (const enName of enemyNames) {
  const idData = gdb.enemies(enName, { resultLanguage: "Indonesian" });
  const enData = gdb.enemies(enName, { resultLanguage: "English" });
  if (!idData || idData.enemyType !== "BOSS") continue;

  const fname =
    idData.images?.filename_icon ||
    idData.images?.filename_investigationIcon ||
    enData?.images?.filename_icon ||
    "";

  const enLower = (enData?.name || enName).toLowerCase();
  const isWeekly =
    idData.categoryType === "CODEX_SUBTYPE_BOSS" ||
    WEEKLY_BOSS_KEYWORDS.some((kw) => enLower.includes(kw));

  const rewards = (idData.rewardPreview || [])
    .slice(0, 6)
    .map((r) => r.name)
    .filter(Boolean);

  bosses.push({
    id: slugify(enData?.name || idData.name),
    name: idData.name,
    nameEn: enData?.name || idData.name,
    bossKind: isWeekly ? "weekly" : "world",
    bossKindLabel: isWeekly ? "Weekly Boss (Trounce Domain)" : "World Boss",
    categoryText: idData.categoryText || "Musuh Kuat",
    title:
      (idData.specialNames && idData.specialNames[0]) ||
      (enData?.specialNames && enData.specialNames[0]) ||
      idData.categoryText ||
      "Penguasa Medan Pertempuran",
    description: idData.description || enData?.description || "",
    rewards,
    iconUrl: fname
      ? `https://gi.yatta.moe/assets/UI/monster/${fname}.png`
      : "https://gi.yatta.moe/assets/UI/monster/UI_MonsterIcon_Gargoyle_Fafnir.png",
  });
}

bosses.sort((a, b) => {
  if (a.bossKind !== b.bossKind) return a.bossKind === "weekly" ? -1 : 1;
  return a.name.localeCompare(b.name);
});

fs.writeFileSync(
  path.join(DB_DIR, "bosses.json"),
  JSON.stringify(bosses, null, 2),
  "utf-8"
);
console.log(
  `Saved ${bosses.length} bosses (${bosses.filter((b) => b.bossKind === "weekly").length} weekly, ${bosses.filter((b) => b.bossKind === "world").length} world) to bosses.json`
);

// 3. Enrich characters.json with ascensionMaterials for StoryReader cross-linking
console.log("Enriching characters.json with ascension materials...");
const charsPath = path.join(DB_DIR, "characters.json");
const chars = JSON.parse(fs.readFileSync(charsPath, "utf-8"));

const materialIconCache = new Map();
function getMaterialIcon(matName) {
  if (materialIconCache.has(matName)) return materialIconCache.get(matName);
  const m = gdb.materials(matName, { resultLanguage: "Indonesian" }) || gdb.materials(matName);
  const fname = m?.images?.filename_icon;
  const url = fname ? `https://gi.yatta.moe/assets/UI/${fname}.png` : "";
  materialIconCache.set(matName, {
    name: m?.name || matName,
    iconUrl: url,
    category: m?.typeText || "Material",
  });
  return materialIconCache.get(matName);
}

let enrichedCount = 0;
for (const c of chars) {
  const gdbChar =
    gdb.characters(c.name, { resultLanguage: "Indonesian" }) ||
    gdb.characters(c.id, { resultLanguage: "Indonesian" });
  if (gdbChar && gdbChar.costs && gdbChar.costs.ascend6) {
    const mats = gdbChar.costs.ascend6
      .filter((item) => item.name !== "Mora" && item.id !== 202)
      .map((item) => {
        const info = getMaterialIcon(item.name);
        return {
          name: info.name,
          category: info.category,
          iconUrl: info.iconUrl || "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104104.png",
        };
      });
    if (mats.length > 0) {
      c.ascensionMaterials = mats;
      enrichedCount++;
    }
  }
}

fs.writeFileSync(charsPath, JSON.stringify(chars, null, 2), "utf-8");
console.log(`Enriched ${enrichedCount}/${chars.length} characters with ascension materials`);
