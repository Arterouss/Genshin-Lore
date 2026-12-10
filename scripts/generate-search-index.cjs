const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const ROOT = path.join(__dirname, "..");
const CONTENT_DIR = path.join(ROOT, "content", "stories");
const DATA_DIR = path.join(ROOT, "src", "data");

const index = [];

// 1. Stories from content/stories
function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const res = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) res.push(...walk(full));
    else if (entry.name.endsWith(".md")) res.push(full);
  }
  return res;
}

for (const file of walk(CONTENT_DIR)) {
  const raw = fs.readFileSync(file, "utf-8");
  const { data } = matter(raw);
  const rel = path.relative(CONTENT_DIR, file);
  const slug = rel.replace(/\.md$/, "").replace(/\\/g, "-").replace(/\//g, "-");
  index.push({
    id: `story-${slug}`,
    title: data.title || slug,
    subtitle: `${data.region || "Teyvat"} • ${data.character || data.category || "Cerita"}`,
    type: data.category === "character-backstory" ? "Biografi" : "Cerita",
    href: `/lore/${slug}`,
  });
}

// 2. Characters
const chars = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "database", "characters.json"), "utf-8"));
for (const c of chars) {
  index.push({
    id: `char-${c.id}`,
    title: c.name,
    subtitle: `${c.rarity}★ ${c.element?.toUpperCase() || ""} • ${c.region} • ${c.title || ""}`,
    type: "Karakter",
    href: `/database?tab=characters&q=${encodeURIComponent(c.name)}`,
  });
}

// 3. Weapons
const weapons = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "database", "weapons.json"), "utf-8"));
for (const w of weapons) {
  index.push({
    id: `wpn-${w.id}`,
    title: w.name,
    subtitle: `${w.rarity}★ ${w.type} • ${w.subStat || ""}`,
    type: "Senjata",
    href: `/database?tab=weapons&q=${encodeURIComponent(w.name)}`,
  });
}

// 4. Artifacts
const artifacts = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "database", "artifacts.json"), "utf-8"));
for (const a of artifacts) {
  index.push({
    id: `art-${a.id}`,
    title: a.name,
    subtitle: `${a.maxRarity}★ Set Artefak • ${a.nameEn}`,
    type: "Artefak",
    href: `/database?tab=artifacts&q=${encodeURIComponent(a.name)}`,
  });
}

// 5. Bosses
const bosses = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "database", "bosses.json"), "utf-8"));
for (const b of bosses) {
  index.push({
    id: `boss-${b.id}`,
    title: b.name,
    subtitle: `${b.bossKindLabel} • ${b.categoryText}`,
    type: "Boss",
    href: `/perpustakaan`,
  });
}

// 6. Community Theories
const theories = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "community-theories.json"), "utf-8"));
for (const t of theories) {
  index.push({
    id: `theory-${t.id}`,
    title: t.title,
    subtitle: `Teori Komunitas • ${t.topic}`,
    type: "Teori",
    href: `/community/${t.slug}`,
  });
}

// 7. Timeline
const timeline = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "timeline.json"), "utf-8"));
for (const ev of timeline) {
  index.push({
    id: `tl-${ev.id}`,
    title: ev.title,
    subtitle: `${ev.period} • ${ev.eraLabel}`,
    type: "Timeline",
    href: `/timeline`,
  });
}

// 8. Glossary & Factions
const glossary = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "glossary-factions.json"), "utf-8"));
for (const f of glossary.factions) {
  index.push({
    id: `fac-${f.id}`,
    title: f.name,
    subtitle: `Faksi • ${f.region}`,
    type: "Faksi",
    href: `/glosarium`,
  });
}
for (const term of glossary.terms) {
  index.push({
    id: `term-${term.id}`,
    title: term.term,
    subtitle: `Glosarium • ${term.category}`,
    type: "Glosarium",
    href: `/glosarium`,
  });
}

// 9. Lore Books
const books = JSON.parse(fs.readFileSync(path.join(DATA_DIR, "books.json"), "utf-8"));
for (const bk of books) {
  index.push({
    id: `book-${bk.id}`,
    title: bk.title,
    subtitle: `Kitab • ${bk.region}`,
    type: "Kitab",
    href: `/perpustakaan`,
  });
}

fs.writeFileSync(
  path.join(DATA_DIR, "search-index.json"),
  JSON.stringify(index),
  "utf-8"
);
console.log(`Generated search-index.json with ${index.length} searchable entries!`);
