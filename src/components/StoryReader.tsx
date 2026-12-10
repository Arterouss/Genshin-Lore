"use client";

import { useState, useEffect, useMemo } from "react";
import type { StoryFull } from "@/types/story";
import type { CharacterInfo } from "@/types/database";
import charactersData from "@/data/database/characters.json";
import ElementBadge from "@/components/ElementBadge";
import { useAudio } from "@/context/AudioContext";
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
  Headphones,
  Pause,
  ChevronLeft,
  Zap,
  BookOpen,
  Sparkles,
  Volume2,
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
  const { play, togglePlay, isPlaying, track } = useAudio();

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

  // Load saved preferences (bookmark & font size)
  useEffect(() => {
    setSaved(isBookmarked(story.slug));
    setFontSizeState(getReaderFontSize());
  }, [story.slug]);

  // Track scroll reading progress and persist to history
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

    // Initial history touch so story appears in "Lanjut Baca"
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

  const isVoiceLinePlaying = isPlaying && track?.url === story.audioUrl && Boolean(story.audioUrl);
  const isAiNarrating =
    isPlaying && track?.isAiVoice && track?.title?.includes(story.title);

  const handlePlayVoiceLine = () => {
    if (isVoiceLinePlaying) {
      togglePlay();
    } else {
      play({
        title: `${story.character || story.title} (Suara Resmi Karakter)`,
        character: story.character,
        region: story.region,
        url: story.audioUrl!,
        duration: "Voice Line",
        isAiVoice: false,
      });
    }
  };

  const handlePlayAiNarration = () => {
    if (isAiNarrating) {
      togglePlay();
    } else {
      const cleanNarrative = story.contentHtml
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      const textToNarrate =
        mode === "ringkas"
          ? `${story.title}. Cerita wilayah ${story.region}. ${
              story.character ? `Membahas ${story.character}. ` : ""
            }Intisari: ${story.summary}`
          : `${story.title}. Kisah dari wilayah ${story.region}. ${
              story.character ? `Membahas karakter ${story.character}. ` : ""
            }${cleanNarrative}`;

      play({
        title: `${story.title} (Narasi AI)`,
        character: story.character,
        region: story.region,
        speechText: textToNarrate,
        duration: mode === "ringkas" ? "Intisari AI" : "Narasi Penuh AI",
        isAiVoice: true,
      });
    }
  };

  return (
    <>
      {/* Sticky Top Reading Progress Bar */}
      <div className="fixed top-16 left-0 right-0 z-30 h-1 bg-celestia-950/80 pointer-events-none">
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
            Kembali ke Arsip Teyvat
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
                  ? "bg-gold-400/20 border-gold-400/60 text-gold-200"
                  : "bg-celestia-900 border-gold-300/20 text-parchment-dim hover:text-gold-200 hover:border-gold-300/40"
              }`}
              title="Simpan cerita ke Daftar Bacaan"
            >
              <Bookmark size={14} className={saved ? "fill-gold-300 text-gold-300" : ""} />
              <span>{saved ? "Tersimpan" : "Simpan"}</span>
            </button>
          </div>
        </div>

        {/* Header Cerita */}
        <header className="mb-10">
          {/* Character Image Banner in Reader Header if available */}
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
                        ? "bg-amber-950/90 text-gold-300 border-gold-400/80 shadow-[0_0_12px_rgba(229,186,105,0.4)]"
                        : "bg-purple-950/90 text-purple-200 border-purple-400/80 shadow-[0_0_12px_rgba(198,123,242,0.4)]"
                    }`}
                  >
                    <span className="text-gold-300">{story.rarity === 5 ? "★★★★★" : "★★★★"}</span>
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
                    ? "bg-gradient-to-r from-amber-500/25 to-yellow-600/15 text-gold-300 border-gold-400/50 shadow-gold-500/20"
                    : "bg-gradient-to-r from-purple-500/25 to-violet-600/15 text-purple-300 border-purple-400/50 shadow-purple-500/20"
                }`}
              >
                <span className="text-[11px] tracking-tight">
                  {story.rarity === 5 ? "★★★★★" : "★★★★"}
                </span>
                <span>Bintang {story.rarity}</span>
              </span>
            )}
            <span className="text-xs text-parchment-muted bg-celestia-700 border border-celestia-500 px-2.5 py-0.5 rounded-full">
              {story.region}
            </span>
            {story.element && story.element !== "none" && (
              <ElementBadge element={story.element} />
            )}
            <span className="text-[11px] text-emerald-300/90 bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-0.5 rounded-full">
              Progres Baca: {scrollProgress}%
            </span>
          </div>

          <h1
            className="text-2xl sm:text-4xl font-bold text-gold-200 leading-tight mb-4 glow-gold-text"
            style={{ fontFamily: "Cinzel, Georgia, serif" }}
          >
            {story.title}
          </h1>

          {story.character && (
            <p className="text-parchment-dim text-lg mb-4">{story.character}</p>
          )}

          {/* Kotak Ringkasan Intisari */}
          <div className="bg-scroll-800 border border-gold-300/15 rounded-xl p-5 mb-6 primogem-corner">
            <p className="text-xs text-gold-300/70 tracking-widest uppercase mb-2 font-bold flex items-center gap-1.5">
              <Sparkles size={12} className="text-gold-300" /> Intisari Singkat
            </p>
            <p className="text-parchment-dim leading-relaxed italic">{story.summary}</p>
          </div>

          {/* Bar Metadata & Tombol Audio */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-gold-300/15">
            <div className="flex items-center gap-4 text-parchment-muted text-sm">
              <span className="flex items-center gap-1.5">
                <Clock size={14} />
                {story.readingTime} baca
              </span>
              {story.audioUrl && (
                <span className="flex items-center gap-1.5 text-emerald-300" title="Suara resmi karakter tersedia">
                  <Volume2 size={14} />
                  Suara Karakter
                </span>
              )}
            </div>

            {/* Group Tombol Audio (Suara Karakter & Narator AI) */}
            <div className="flex flex-wrap items-center gap-2">
              {story.audioUrl && (
                <button
                  onClick={handlePlayVoiceLine}
                  className={`flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all border shadow-md ${
                    isVoiceLinePlaying
                      ? "bg-gradient-to-r from-emerald-500 to-emerald-400 text-celestia-950 font-bold shadow-emerald-500/20 animate-pulse"
                      : "bg-emerald-500/15 border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/25"
                  }`}
                  title="Dengarkan rekaman suara resmi karakter berbicara"
                >
                  {isVoiceLinePlaying ? (
                    <>
                      <Pause size={14} className="text-celestia-950" />
                      <span>Jeda Suara</span>
                    </>
                  ) : (
                    <>
                      <Volume2 size={14} className="text-emerald-300" />
                      <span>🎙️ Suara Karakter (JP)</span>
                    </>
                  )}
                </button>
              )}

              <button
                onClick={handlePlayAiNarration}
                className={`flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full transition-all shadow-md ${
                  isAiNarrating
                    ? "bg-gradient-to-r from-gold-400 to-gold-200 text-celestia-950 font-bold glow-gold animate-pulse"
                    : "bg-gold-300/15 border border-gold-300/40 text-gold-300 hover:bg-gold-300/25"
                }`}
                title="Dengarkan Narator AI membaca naskah"
              >
                {isAiNarrating ? (
                  <>
                    <Pause size={14} className="text-celestia-950" />
                    <span>Jeda Narator AI</span>
                  </>
                ) : (
                  <>
                    <Headphones size={14} className="text-gold-300" />
                    <span>Dengarkan Narator AI</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* Automatic Table of Contents (Daftar Isi) */}
        {tocItems.length >= 2 && (
          <div className="mb-8 rounded-2xl bg-celestia-900/75 border border-gold-300/20 overflow-hidden">
            <button
              type="button"
              onClick={() => setTocOpen(!tocOpen)}
              className="w-full px-5 py-3.5 flex items-center justify-between text-xs sm:text-sm font-bold text-gold-200 hover:bg-celestia-800/60 transition-colors"
            >
              <span className="flex items-center gap-2">
                <List size={15} className="text-gold-300" />
                Daftar Isi Naskah ({tocItems.length} Bagian)
              </span>
              <span className="text-[11px] text-parchment-muted">
                {tocOpen ? "Sembunyikan ▲" : "Tampilkan ▼"}
              </span>
            </button>
            {tocOpen && (
              <nav className="px-5 pb-4 pt-1 border-t border-gold-300/10 grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {tocItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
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

        {/* Pembatas Emas */}
        <div className="gold-divider mb-8" />

        {/* Mode Toggle & Tombol Narasi Suara Cepat */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex gap-2 p-1 bg-celestia-800 rounded-xl w-fit border border-gold-300/15">
            {(["ringkas", "narasi"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex items-center gap-1.5 text-sm px-4 py-2 rounded-lg transition-all font-medium ${
                  mode === m
                    ? "bg-gold-300/20 text-gold-200 border border-gold-300/40 shadow-sm"
                    : "text-parchment-muted hover:text-parchment"
                }`}
              >
                {m === "ringkas" ? <Zap size={14} /> : <BookOpen size={14} />}
                {m === "ringkas" ? "Mode Intisari" : "Mode Narasi Lengkap"}
              </button>
            ))}
          </div>

          <button
            onClick={handlePlayAiNarration}
            className={`flex items-center gap-2 text-xs sm:text-sm font-semibold px-4 py-2 rounded-xl transition-all border ${
              isAiNarrating
                ? "bg-gold-400 text-celestia-950 border-gold-300 glow-gold"
                : "bg-celestia-800/90 hover:bg-celestia-700 text-gold-300 border-gold-300/30 hover:border-gold-300/50"
            }`}
            title="Putar naskah sesuai pilihan mode saat ini"
          >
            <Sparkles size={14} className={isAiNarrating ? "animate-spin text-celestia-950" : "text-gold-300"} />
            <span>
              {isAiNarrating
                ? "Jeda Narasi AI"
                : mode === "ringkas"
                ? "Dengarkan Intisari AI"
                : "Dengarkan Cerita Lengkap AI"}
            </span>
          </button>
        </div>

        {/* Callout Penjelasan Mode */}
        {mode === "ringkas" ? (
          <div className="bg-gold-300/5 border border-gold-300/20 rounded-xl p-4 mb-8 flex items-start gap-3">
            <Zap className="text-gold-300 shrink-0 mt-0.5" size={16} />
            <p className="text-parchment-dim text-sm">
              <span className="text-gold-300 font-semibold">Mode Intisari:</span> Poin-poin krusial
              untuk kilas balik cepat. Anda juga bisa menekan tombol audio di atas untuk mendengarkan rangkuman ini secara bersuara.
            </p>
          </div>
        ) : (
          <div className="bg-celestia-800/50 border border-gold-300/10 rounded-xl p-4 mb-8 flex items-start gap-3">
            <BookOpen className="text-gold-300 shrink-0 mt-0.5" size={16} />
            <p className="text-parchment-dim text-sm">
              <span className="text-gold-300 font-semibold">Mode Narasi Lengkap:</span> Menyajikan
              seluruh babak naskah Teyvat dari awal hingga akhir.
            </p>
          </div>
        )}

        {/* Konten Naskah Cerita */}
        <div
          className={`prose-teyvat ${FONT_SIZE_CLASS[fontSize]}`}
          dangerouslySetInnerHTML={{ __html: processedHtml }}
        />

        {/* Cross-Linking: Material Ascension & Senjata Terkait (jika biografi karakter) */}
        {linkedCharacter && (
          <section className="mt-12 p-5 sm:p-6 rounded-2xl bg-celestia-900/80 border border-gold-300/25 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gold-300/15 pb-3">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-gold-300 font-bold">
                  ✦ Koneksi Silang Database Teyvat
                </span>
                <h3
                  className="text-lg sm:text-xl font-bold text-gold-200"
                  style={{ fontFamily: "Cinzel, Georgia, serif" }}
                >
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
                        <p className="text-xs font-bold text-parchment group-hover:text-gold-200 truncate">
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/20 text-xs font-semibold text-parchment hover:text-gold-200 transition-colors"
              >
                <Swords size={14} className="text-gold-300" />
                <span>Cari Senjata {linkedCharacter.weapon} di Database</span>
              </Link>
              <Link
                href="/database?tab=artifacts"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/20 text-xs font-semibold text-parchment hover:text-gold-200 transition-colors"
              >
                <Crown size={14} className="text-amber-300" />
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
            Kembali ke Arsip Teyvat
          </Link>
        </div>
      </article>
    </>
  );
}
