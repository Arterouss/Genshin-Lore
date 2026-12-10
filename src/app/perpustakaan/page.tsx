"use client";

import { useState, useMemo } from "react";
import booksData from "@/data/books.json";
import bossesData from "@/data/database/bosses.json";
import type { BossInfo } from "@/types/database";
import {
  BookOpen,
  Skull,
  Search,
  Sparkles,
  X,
  Quote,
  Award,
  Flame,
} from "lucide-react";

interface LoreBook {
  id: string;
  title: string;
  region: string;
  category: string;
  volumes: string;
  author: string;
  significance: string;
  summary: string;
  keyExcerpts: string[];
  loreAnalysis: string;
}

export default function PerpustakaanPage() {
  const [activeTab, setActiveTab] = useState<"books" | "bosses">("books");
  const [search, setSearch] = useState("");
  const [bossFilter, setBossFilter] = useState<"all" | "weekly" | "world">("all");
  const [selectedBook, setSelectedBook] = useState<LoreBook | null>(null);
  const [selectedBoss, setSelectedBoss] = useState<BossInfo | null>(null);

  const books = booksData as LoreBook[];
  const bosses = bossesData as BossInfo[];

  const weeklyCount = useMemo(
    () => bosses.filter((b) => b.bossKind === "weekly").length,
    [bosses]
  );

  const filteredBooks = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.region.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.summary.toLowerCase().includes(q) ||
        b.loreAnalysis.toLowerCase().includes(q)
    );
  }, [books, search]);

  const filteredBosses = useMemo(() => {
    const q = search.trim().toLowerCase();
    return bosses.filter((b) => {
      const matchKind = bossFilter === "all" || b.bossKind === bossFilter;
      const matchQuery =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.nameEn.toLowerCase().includes(q) ||
        b.categoryText.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q);
      return matchKind && matchQuery;
    });
  }, [bosses, bossFilter, search]);

  const handleBossImgError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.getAttribute("data-fallback") === "1") return;
    target.setAttribute("data-fallback", "1");
    target.src = "https://gi.yatta.moe/assets/UI/monster/UI_MonsterIcon_Gargoyle_Fafnir.png";
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <header className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-300 text-xs font-semibold mb-3">
          <Sparkles size={14} />
          <span>Arsip Terlarang &amp; Bestiary Penguasa Dunia</span>
        </div>
        <h1
          className="text-3xl sm:text-5xl font-black text-parchment tracking-wide mb-3 glow-gold-text"
          style={{ fontFamily: "Cinzel, Georgia, serif" }}
        >
          Perpustakaan &amp; Arsip Boss
        </h1>
        <p className="text-parchment-dim text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Baca intisari kitab-kitab rahasia Teyvat seperti <em>Before Sun and Moon</em> &amp; <em>Perinheri</em>,
          atau pelajari asal-usul seluruh {bosses.length} Boss Mingguan &amp; World Boss Genshin Impact.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
        <button
          onClick={() => {
            setActiveTab("books");
            setSearch("");
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === "books"
              ? "bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 shadow-lg shadow-gold-500/20"
              : "bg-celestia-800/80 text-parchment-dim hover:text-gold-200 border border-gold-300/15"
          }`}
        >
          <BookOpen size={16} />
          <span>Kitab &amp; Buku Lore ({books.length})</span>
        </button>

        <button
          onClick={() => {
            setActiveTab("bosses");
            setSearch("");
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === "bosses"
              ? "bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 shadow-lg shadow-gold-500/20"
              : "bg-celestia-800/80 text-parchment-dim hover:text-gold-200 border border-gold-300/15"
          }`}
        >
          <Skull size={16} />
          <span>Boss Mingguan &amp; World Boss ({bosses.length})</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="bg-celestia-900/70 border border-gold-300/15 rounded-2xl p-4 mb-8 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-parchment-muted"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              activeTab === "books"
                ? "Cari judul kitab, wilayah, atau penulis (contoh: Before Sun and Moon, Alice)..."
                : "Cari nama Boss (contoh: Signora, Azhdaha, Narwhal, Arlecchino, Raiden)..."
            }
            className="w-full pl-10 pr-4 py-2.5 bg-celestia-950 border border-gold-300/20 rounded-xl text-sm text-parchment placeholder:text-parchment-muted focus:outline-none focus:border-gold-400/60"
          />
        </div>

        {activeTab === "bosses" && (
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { key: "all", label: `Semua (${bosses.length})` },
              { key: "weekly", label: `Weekly Boss (${weeklyCount})` },
              { key: "world", label: `World Boss (${bosses.length - weeklyCount})` },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setBossFilter(f.key as "all" | "weekly" | "world")}
                className={`px-3 py-2 rounded-xl text-xs font-bold border transition-colors ${
                  bossFilter === f.key
                    ? "bg-gold-400/20 text-gold-200 border-gold-400/50"
                    : "bg-celestia-950 text-parchment-muted border-gold-300/15 hover:text-gold-300"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: BOOKS */}
      {activeTab === "books" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredBooks.map((book) => (
            <article
              key={book.id}
              onClick={() => setSelectedBook(book)}
              className="primogem-corner group cursor-pointer rounded-2xl bg-scroll-800 border border-gold-300/15 hover:border-gold-300/45 p-6 transition-all hover:glow-gold flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gold-400/15 text-gold-300 border border-gold-300/30">
                    {book.category}
                  </span>
                  <span className="text-[11px] text-parchment-muted bg-celestia-950 px-2.5 py-0.5 rounded-full border border-celestia-700">
                    {book.region}
                  </span>
                </div>

                <h2
                  className="text-xl font-bold text-gold-200 group-hover:text-gold-100 transition-colors mb-1.5"
                  style={{ fontFamily: "Cinzel, Georgia, serif" }}
                >
                  {book.title}
                </h2>
                <p className="text-xs text-parchment-muted mb-3">
                  Penulis: <strong className="text-parchment">{book.author}</strong> • {book.volumes}
                </p>

                <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed mb-4">
                  {book.summary}
                </p>

                <div className="p-3 rounded-xl bg-celestia-950/75 border border-gold-300/10 text-xs text-gold-200/90 italic mb-4">
                  ✦ {book.significance}
                </div>
              </div>

              <div className="pt-3 border-t border-gold-300/10 flex items-center justify-between text-xs text-gold-300 font-semibold">
                <span>Baca Kutipan &amp; Bedah Rahasia</span>
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* TAB 2: BOSSES */}
      {activeTab === "bosses" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredBosses.map((boss) => (
            <article
              key={boss.id}
              onClick={() => setSelectedBoss(boss)}
              className="primogem-corner group cursor-pointer rounded-2xl bg-scroll-800 border border-gold-300/15 hover:border-gold-300/45 p-5 transition-all hover:glow-gold flex flex-col justify-between relative overflow-hidden"
            >
              <div
                className={`absolute top-0 left-0 right-0 h-1 ${
                  boss.bossKind === "weekly"
                    ? "bg-gradient-to-r from-rose-500 via-amber-400 to-rose-500"
                    : "bg-gradient-to-r from-sky-500/80 via-indigo-400/80 to-sky-500/80"
                }`}
              />

              <div>
                <div className="flex items-start gap-3.5 mb-3 mt-1">
                  <div className="w-16 h-16 rounded-2xl bg-celestia-950 border border-gold-300/25 p-1 flex-shrink-0 overflow-hidden flex items-center justify-center shadow-inner">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={boss.iconUrl}
                      alt={boss.name}
                      loading="lazy"
                      onError={handleBossImgError}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span
                      className={`inline-flex items-center gap-1 text-[10px] font-extrabold px-2 py-0.5 rounded-full border mb-1 ${
                        boss.bossKind === "weekly"
                          ? "bg-rose-500/20 text-rose-200 border-rose-400/50"
                          : "bg-sky-500/15 text-sky-200 border-sky-400/40"
                      }`}
                    >
                      {boss.bossKind === "weekly" ? <Flame size={10} /> : <Skull size={10} />}
                      <span>{boss.bossKind === "weekly" ? "Weekly Boss" : "World Boss"}</span>
                    </span>
                    <h3
                      className="text-sm sm:text-base font-bold text-parchment group-hover:text-gold-200 transition-colors line-clamp-2 leading-snug"
                      style={{ fontFamily: "Cinzel, Georgia, serif" }}
                    >
                      {boss.name}
                    </h3>
                  </div>
                </div>

                <p className="text-[11px] text-gold-300/85 italic mb-2 truncate">{boss.title}</p>

                <p className="text-xs text-parchment-dim line-clamp-3 leading-relaxed mb-4">
                  {boss.description}
                </p>
              </div>

              <div className="pt-2.5 border-t border-gold-300/10 flex items-center justify-between text-xs text-gold-300 font-semibold">
                <span className="text-[11px] text-parchment-muted">{boss.categoryText}</span>
                <span>Detail Lore →</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Book Detail Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedBook(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-celestia-900 border border-gold-300/35 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBook(null)}
              className="absolute top-5 right-5 text-parchment-muted hover:text-parchment p-1.5 rounded-lg hover:bg-celestia-800"
            >
              <X size={20} />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-gold-400/15 text-gold-300 border border-gold-300/30">
                {selectedBook.category}
              </span>
              <span className="text-xs text-parchment-muted">{selectedBook.region}</span>
            </div>

            <h2
              className="text-2xl sm:text-3xl font-black text-gold-200 mb-1 pr-8"
              style={{ fontFamily: "Cinzel, Georgia, serif" }}
            >
              {selectedBook.title}
            </h2>
            <p className="text-xs text-parchment-muted mb-5">
              Penulis: {selectedBook.author} • {selectedBook.volumes}
            </p>

            <div className="space-y-5">
              <div>
                <h4 className="text-xs uppercase font-bold text-gold-300 tracking-wider mb-1.5">
                  Ringkasan Isi Kitab
                </h4>
                <p className="text-sm text-parchment-dim leading-relaxed">{selectedBook.summary}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase font-bold text-gold-300 tracking-wider mb-2 flex items-center gap-1.5">
                  <Quote size={13} /> Kutipan Penting
                </h4>
                <div className="space-y-2.5">
                  {selectedBook.keyExcerpts.map((quote, idx) => (
                    <blockquote
                      key={idx}
                      className="p-3.5 rounded-xl bg-celestia-950/90 border-l-4 border-gold-400 text-xs sm:text-sm italic text-parchment leading-relaxed"
                    >
                      {quote}
                    </blockquote>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gold-400/10 border border-gold-300/25">
                <h4 className="text-xs uppercase font-bold text-gold-300 tracking-wider mb-1.5">
                  ✦ Makna &amp; Analisis Lore
                </h4>
                <p className="text-xs sm:text-sm text-parchment leading-relaxed">
                  {selectedBook.loreAnalysis}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Boss Detail Modal */}
      {selectedBoss && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedBoss(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-celestia-900 border border-gold-300/35 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedBoss(null)}
              className="absolute top-5 right-5 text-parchment-muted hover:text-parchment p-1.5 rounded-lg hover:bg-celestia-800"
            >
              <X size={20} />
            </button>

            <div className="flex items-start gap-4 mb-5">
              <div className="w-20 h-20 rounded-2xl bg-celestia-950 border border-gold-300/30 p-1.5 flex-shrink-0 overflow-hidden flex items-center justify-center shadow-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedBoss.iconUrl}
                  alt={selectedBoss.name}
                  onError={handleBossImgError}
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="flex-1 min-w-0 pr-6">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span
                    className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${
                      selectedBoss.bossKind === "weekly"
                        ? "bg-rose-500/20 text-rose-200 border-rose-400/50"
                        : "bg-sky-500/20 text-sky-200 border-sky-400/50"
                    }`}
                  >
                    {selectedBoss.bossKindLabel}
                  </span>
                  <span className="text-xs text-parchment-muted bg-celestia-800 px-2.5 py-0.5 rounded-full border border-celestia-600">
                    {selectedBoss.categoryText}
                  </span>
                </div>
                <h2
                  className="text-2xl font-black text-gold-200"
                  style={{ fontFamily: "Cinzel, Georgia, serif" }}
                >
                  {selectedBoss.name}
                </h2>
                <p className="text-xs text-gold-300/80 italic">{selectedBoss.title}</p>
              </div>
            </div>

            <div className="mb-5">
              <h4 className="text-xs uppercase font-bold text-gold-300 tracking-wider mb-2">
                Catatan Arsip &amp; Asal-Usul Boss
              </h4>
              <p className="text-sm text-parchment-dim leading-relaxed whitespace-pre-line bg-celestia-950/70 p-4 rounded-xl border border-gold-300/15">
                {selectedBoss.description}
              </p>
            </div>

            {selectedBoss.rewards && selectedBoss.rewards.length > 0 && (
              <div>
                <h4 className="text-xs uppercase font-bold text-gold-300 tracking-wider mb-2 flex items-center gap-1.5">
                  <Award size={13} /> Material &amp; Hadiah Drop Utama
                </h4>
                <div className="flex flex-wrap gap-2">
                  {selectedBoss.rewards.map((r) => (
                    <span
                      key={r}
                      className="text-xs px-3 py-1 rounded-lg bg-celestia-950 border border-gold-300/15 text-parchment"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
