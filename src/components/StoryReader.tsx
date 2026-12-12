"use client";

import { useState, useEffect, useMemo } from "react";
import type { StoryFull } from "@/types/story";
import type { CharacterInfo } from "@/types/database";
import charactersData from "@/data/database/characters.json";
import ElementBadge from "@/components/ElementBadge";
import {
  isBookmarked,
  toggleBookmark,
  saveReadingProgress,
  getReaderFontSize,
  setReaderFontSize,
  type ReaderFontSize,
} from "@/lib/reader-prefs";
import {
  Clock,
  ChevronLeft,
  Zap,
  BookOpen,
  Sparkles,
  Bookmark,
  Type,
  List,
  Swords,
  Crown,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";
import CommentSection from "@/components/CommentSection";

type Mode = "ringkas" | "narasi";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

const FONT_SIZE_CLASS: Record<ReaderFontSize, string> = {
  sm: "text-sm leading-relaxed",
  base: "text-base leading-relaxed",
  lg: "text-lg leading-loose",
};

export default function StoryReader({ story }: { story: StoryFull }) {
  const [mode, setMode] = useState<Mode>("narasi");
  const [saved, setSaved] = useState(false);
  const [fontSize, setFontSizeState] = useState<ReaderFontSize>("base");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);

  // Cross-link character data from database (for ascension materials & weapon link)
  const linkedCharacter = useMemo(() => {
    const list = charactersData as CharacterInfo[];
    if (story.character) {
      const charLower = story.character.toLowerCase();
      const byName = list.find(
        (c) => c.name.toLowerCase() === charLower || c.id.toLowerCase() === charLower
      );
      if (byName) return byName;
    }
    if (story.slug.startsWith("character-backstory-")) {
      const id = story.slug.replace("character-backstory-", "").toLowerCase();
      return list.find((c) => c.id.toLowerCase() === id) || null;
    }
    return null;
  }, [story.character, story.slug]);

  // Inject heading IDs and extract automatic Table of Contents
  const { processedHtml, tocItems } = useMemo(() => {
    const items: TocItem[] = [];
    let counter = 0;
    const htmlWithIds = story.contentHtml.replace(
      /<(h[23])([^>]*)>([\s\S]*?)<\/\1>/gi,
      (_match, tag, attrs, inner) => {
        const plain = inner.replace(/<[^>]+>/g, "").trim();
        const id = `bab-${++counter}`;
        items.push({ id, text: plain, level: tag.toLowerCase() === "h2" ? 2 : 3 });
        return `<${tag}${attrs} id="${id}" style="scroll-margin-top: 90px;">${inner}</${tag}>`;
      }
    );
    return { processedHtml: htmlWithIds, tocItems: items };
  }, [story.contentHtml]);

  useEffect(() => {
    setSaved(isBookmarked(story.slug));
    setFontSizeState(getReaderFontSize());
  }, [story.slug]);

  useEffect(() => {
    let lastSavedPct = -1;
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;
      const pct = Math.min(100, Math.max(0, Math.round((window.scrollY / docHeight) * 100)));
      setScrollProgress(pct);
      if (Math.abs(pct - lastSavedPct) >= 10 || pct >= 95) {
        lastSavedPct = pct;
        saveReadingProgress({
          slug: story.slug,
          title: story.title,
          region: story.region,
          progress: pct,
        });
      }
    };

    saveReadingProgress({
      slug: story.slug,
      title: story.title,
      region: story.region,
      progress: 5,
    });

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [story.slug, story.title, story.region]);

  const handleToggleBookmark = () => {
    const nowSaved = toggleBookmark({
      slug: story.slug,
      title: story.title,
      region: story.region,
      category: story.category,
    });
    setSaved(nowSaved);
  };

  const handleChangeFont = (size: ReaderFontSize) => {
    setFontSizeState(size);
    setReaderFontSize(size);
  };

  return (
    <>
      {/* Sticky Top Reading Progress Bar */}
      <div className="fixed top-16 sm:top-[68px] left-0 right-0 z-30 h-1 bg-celestia-950/80 pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-emerald-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Bar: Kembali + Bookmark + Font Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 text-parchment-muted hover:text-gold-300 text-sm transition-colors"
          >
            <ChevronLeft size={16} />
            Kembali ke Katalog Lore
          </Link>

          <div className="flex items-center gap-2">
            {/* Font Size Switcher */}
            <div className="flex items-center gap-1 bg-celestia-900 border border-gold-300/20 rounded-xl p-1">
              <Type size={13} className="text-gold-300/80 ml-1.5 mr-0.5" />
              {(
                [
                  { key: "sm", label: "A-" },
                  { key: "base", label: "A" },
                  { key: "lg", label: "A+" },
                ] as { key: ReaderFontSize; label: string }[]
              ).map((f) => (
                <button
                  key={f.key}
                  type="button"
                  onClick={() => handleChangeFont(f.key)}
                  className={`px-2 py-0.5 rounded-lg text-xs font-bold transition-colors ${
                    fontSize === f.key
                      ? "bg-gold-400 text-celestia-950"
                      : "text-parchment-muted hover:text-gold-200"
                  }`}
                  title={`Ukuran teks ${f.label}`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {/* Bookmark Toggle */}
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all ${
                saved
                  ? "bg-gold-400/20 border-gold-400/60 text-gold-300"
                  : "bg-celestia-900 border-gold-300/20 text-parchment-dim hover:text-gold-300 hover:border-gold-300/40"
              }`}
              title="Simpan cerita ke Daftar Bacaan"
            >
              <Bookmark size={14} className={saved ? "fill-gold-300 text-gold-300" : ""} />
              <span>{saved ? "Tersimpan" : "Simpan"}</span>
            </button>
          </div>
        </div>

        {/* Header Cerita */}
        <header className="mb-8">
          {story.coverImage && (
            <div className="relative w-full max-h-72 aspect-[21/9] sm:aspect-[24/9] rounded-2xl overflow-hidden mb-8 border border-gold-300/25 bg-celestia-950 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={story.coverImage}
                alt={story.character || story.title}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  const target = e.currentTarget;
                  if (story.character && !target.src.includes("gi.yatta.moe")) {
                    const charClean = story.character.replace(/[\s'-]/g, "");
                    target.src = `https://gi.yatta.moe/assets/UI/UI_AvatarIcon_${charClean}.png`;
                  }
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-celestia-900 via-transparent to-black/30 pointer-events-none" />
              {story.rarity && (
                <div className="absolute top-3 left-3 z-10">
                  <span
                    className={`inline-flex items-center gap-1.5 text-xs font-black px-3 py-1 rounded-lg border shadow-xl backdrop-blur-md ${
                      story.rarity === 5
                        ? "bg-amber-950/90 text-amber-300 border-amber-400/80"
                        : "bg-purple-950/90 text-purple-200 border-purple-400/80"
                    }`}
                  >
                    <span className="text-amber-300">{story.rarity === 5 ? "★★★★★" : "★★★★"}</span>
                    <span>{story.rarity}★</span>
                  </span>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-2 items-center mb-4">
            {!story.coverImage && story.rarity && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border shadow-sm ${
                  story.rarity === 5
                    ? "bg-amber-500/20 text-amber-300 border-amber-400/50"
                    : "bg-purple-500/20 text-purple-300 border-purple-400/50"
                }`}
              >
                <span className="text-[11px] tracking-tight">
                  {story.rarity === 5 ? "★★★★★" : "★★★★"}
                </span>
                <span>Bintang {story.rarity}</span>
              </span>
            )}
            <span className="text-xs text-parchment-dim bg-celestia-700 border border-celestia-500 px-2.5 py-0.5 rounded-full">
              {story.region}
            </span>
            {story.element && story.element !== "none" && (
              <ElementBadge element={story.element} />
            )}
            <span className="flex items-center gap-1 text-xs text-parchment-muted px-2 py-0.5">
              <Clock size={13} />
              {story.readingTime} baca
            </span>
            <span className="text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
              Progres Baca: {scrollProgress}%
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold text-parchment leading-tight mb-3">
            {story.title}
          </h1>

          {story.character && (
            <p className="text-gold-300 font-semibold text-base sm:text-lg mb-4">
              Tokoh Utama: {story.character}
            </p>
          )}

          {/* Kotak Ringkasan Intisari */}
          <div className="bg-scroll-800 border border-gold-300/20 rounded-2xl p-5 primogem-corner">
            <p className="text-xs text-gold-300 tracking-wider uppercase mb-2 font-bold flex items-center gap-1.5">
              <Sparkles size={13} /> Intisari Singkat
            </p>
            <p className="text-parchment-dim leading-relaxed">{story.summary}</p>
          </div>
        </header>

        {/* Automatic Table of Contents (Daftar Isi) */}
        {tocItems.length >= 2 && (
          <div className="mb-8 rounded-2xl bg-scroll-800 border border-gold-300/20 overflow-hidden">
            <button
              type="button"
              onClick={() => setTocOpen(!tocOpen)}
              className="w-full px-5 py-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-gold-300 hover:bg-scroll-700 transition-colors"
            >
              <span className="flex items-center gap-2">
                <List size={15} />
                Daftar Isi Naskah ({tocItems.length} Bagian)
              </span>
              <span className="text-[11px] text-parchment-muted">
                {tocOpen ? "Sembunyikan ▲" : "Tampilkan ▼"}
              </span>
            </button>
            {tocOpen && (
              <nav className="px-5 pb-4 pt-2 border-t border-gold-300/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMode("narasi")}
                    className={`text-xs py-1 text-parchment-dim hover:text-gold-300 transition-colors truncate ${
                      item.level === 3 ? "pl-3 text-parchment-muted" : "font-semibold"
                    }`}
                  >
                    • {item.text}
                  </a>
                ))}
              </nav>
            )}
          </div>
        )}

        <div className="gold-divider mb-8" />

        {/* Mode Baca Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex gap-2 p-1 bg-scroll-800 rounded-xl w-fit border border-gold-300/15">
            {(["narasi", "ringkas"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex items-center gap-1.5 text-xs sm:text-sm px-4 py-2 rounded-lg transition-all font-bold ${
                  mode === m
                    ? "bg-gold-400 text-celestia-950 shadow-sm"
                    : "text-parchment-dim hover:text-parchment"
                }`}
              >
                {m === "ringkas" ? <Zap size={14} /> : <BookOpen size={14} />}
                {m === "ringkas" ? "Mode Ringkasan Cepat" : "Mode Naskah Lengkap"}
              </button>
            ))}
          </div>
        </div>

        {/* Konten Naskah Cerita */}
        {mode === "ringkas" ? (
          <div className="p-6 rounded-2xl bg-scroll-800 border border-gold-300/20 space-y-4">
            <div className="flex items-center gap-2 text-gold-300 font-bold text-sm">
              <Zap size={16} />
              <span>Ringkasan Kilat &amp; Pokok Bahasan</span>
            </div>
            <p className="text-parchment leading-relaxed text-sm sm:text-base">
              {story.summary}
            </p>
            {tocItems.length > 0 && (
              <div className="pt-3 border-t border-gold-300/15">
                <p className="text-xs font-bold uppercase tracking-wider text-parchment-muted mb-2">
                  Babak yang Dibahas dalam Naskah Lengkap:
                </p>
                <ul className="space-y-1.5 text-sm text-parchment-dim">
                  {tocItems.map((item) => (
                    <li key={item.id} className="flex items-center gap-2">
                      <span className="text-gold-300">•</span>
                      <button
                        type="button"
                        onClick={() => {
                          setMode("narasi");
                          setTimeout(() => {
                            document.getElementById(item.id)?.scrollIntoView({ behavior: "smooth" });
                          }, 50);
                        }}
                        className="hover:text-gold-300 hover:underline text-left"
                      >
                        {item.text}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <button
              type="button"
              onClick={() => setMode("narasi")}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold-400 text-celestia-950 font-bold text-xs"
            >
              <BookOpen size={14} />
              <span>Baca Naskah Lengkap Sekarang</span>
            </button>
          </div>
        ) : (
          <div
            className={`prose-teyvat ${FONT_SIZE_CLASS[fontSize]}`}
            dangerouslySetInnerHTML={{ __html: processedHtml }}
          />
        )}

        {/* Cross-Linking: Material Ascension & Senjata Terkait */}
        {linkedCharacter && (
          <section className="mt-12 p-5 sm:p-6 rounded-2xl bg-scroll-800 border border-gold-300/25 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-300/15 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gold-300 font-bold">
                  ✦ Koneksi Silang Database Teyvat
                </span>
                <h3 className="text-lg sm:text-xl font-extrabold text-parchment">
                  Material Ascension &amp; Perlengkapan {linkedCharacter.name}
                </h3>
              </div>
              <Link
                href={`/database?tab=characters&q=${encodeURIComponent(linkedCharacter.name)}`}
                className="text-xs font-bold text-gold-300 hover:underline flex items-center gap-1"
              >
                <span>Lihat Profil Database</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            {linkedCharacter.ascensionMaterials && linkedCharacter.ascensionMaterials.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {linkedCharacter.ascensionMaterials.map((mat) => {
                  const isWorld =
                    mat.category.toLowerCase().includes("khas") ||
                    mat.category.toLowerCase().includes("specialty");
                  return (
                    <Link
                      key={mat.name}
                      href={`/database?tab=${isWorld ? "world-items" : "materials"}&q=${encodeURIComponent(mat.name)}`}
                      className="flex items-center gap-3 p-3 rounded-xl bg-celestia-950/90 hover:bg-celestia-800 border border-gold-300/15 hover:border-gold-300/45 transition-all group"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={mat.iconUrl}
                        alt={mat.name}
                        className="w-10 h-10 object-contain shrink-0 group-hover:scale-110 transition-transform"
                        onError={(e) => {
                          e.currentTarget.src = "https://gi.yatta.moe/assets/UI/UI_ItemIcon_104104.png";
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-parchment group-hover:text-gold-300 truncate">
                          {mat.name}
                        </p>
                        <p className="text-[10px] text-parchment-muted truncate">
                          {mat.category}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

            <div className="flex flex-wrap gap-2.5 pt-2">
              <Link
                href={`/database?tab=weapons&q=${encodeURIComponent(linkedCharacter.weapon)}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/20 text-xs font-semibold text-parchment hover:text-gold-300 transition-colors"
              >
                <Swords size={14} className="text-gold-300" />
                <span>Cari Senjata {linkedCharacter.weapon} di Database</span>
              </Link>
              <Link
                href="/database?tab=artifacts"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/20 text-xs font-semibold text-parchment hover:text-gold-300 transition-colors"
              >
                <Crown size={14} className="text-amber-400" />
                <span>Jelajahi 63 Set Artefak &amp; Lore</span>
              </Link>
            </div>
          </section>
        )}

        {/* Kolom Komentar & Diskusi Pengelana */}
        <CommentSection storySlug={story.slug} storyTitle={story.title} />

        {/* Tombol Kembali di Bagian Bawah */}
        <div className="mt-16 pt-8 border-t border-gold-300/10 text-center">
          <Link
            href="/katalog"
            className="inline-flex items-center gap-1.5 text-parchment-muted hover:text-gold-300 text-sm transition-colors"
          >
            <ChevronLeft size={16} />
            Kembali ke Katalog Lore
          </Link>
        </div>
      </article>
    </>
  );
}
