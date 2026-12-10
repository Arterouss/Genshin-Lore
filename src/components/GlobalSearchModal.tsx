"use client";

import { useEffect, useState, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  X,
  ArrowRight,
  Bookmark,
  Clock,
  Sparkles,
  Loader2,
} from "lucide-react";
import {
  getBookmarks,
  getReadingHistory,
  type SavedStoryItem,
  type ReadingHistoryItem,
} from "@/lib/reader-prefs";

interface SearchEntry {
  id: string;
  title: string;
  subtitle: string;
  type: string;
  href: string;
}

const TYPE_BADGE: Record<string, string> = {
  Cerita: "bg-gold-400/20 text-gold-300 border-gold-400/40",
  Biografi: "bg-emerald-500/20 text-emerald-300 border-emerald-400/40",
  Karakter: "bg-sky-500/20 text-sky-300 border-sky-400/40",
  Senjata: "bg-amber-500/20 text-amber-200 border-amber-400/40",
  Artefak: "bg-purple-500/20 text-purple-200 border-purple-400/40",
  Boss: "bg-rose-500/20 text-rose-200 border-rose-400/40",
  Teori: "bg-cyan-500/20 text-cyan-200 border-cyan-400/40",
  Timeline: "bg-indigo-500/20 text-indigo-200 border-indigo-400/40",
  Faksi: "bg-orange-500/20 text-orange-200 border-orange-400/40",
  Glosarium: "bg-teal-500/20 text-teal-200 border-teal-400/40",
  Kitab: "bg-yellow-500/20 text-yellow-200 border-yellow-400/40",
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: "search" | "bookmarks";
}

export default function GlobalSearchModal({
  isOpen,
  onClose,
  initialMode = "search",
}: Props) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [bookmarks, setBookmarks] = useState<SavedStoryItem[]>([]);
  const [history, setHistory] = useState<ReadingHistoryItem[]>([]);

  // Lazy load search-index.json only on first open
  useEffect(() => {
    if (!isOpen) return;
    setBookmarks(getBookmarks());
    setHistory(getReadingHistory());
    setSelectedIndex(0);

    if (initialMode === "search") {
      setTimeout(() => inputRef.current?.focus(), 40);
    }

    if (!entries) {
      setLoading(true);
      import("@/data/search-index.json")
        .then((mod) => setEntries(mod.default as SearchEntry[]))
        .finally(() => setLoading(false));
    }
  }, [isOpen, entries, initialMode]);

  const results = useMemo(() => {
    if (!entries) return [];
    const q = query.trim().toLowerCase();
    if (!q && typeFilter === "all") return [];
    return entries
      .filter((e) => {
        const matchType = typeFilter === "all" || e.type === typeFilter;
        const matchQuery =
          !q ||
          e.title.toLowerCase().includes(q) ||
          e.subtitle.toLowerCase().includes(q) ||
          e.type.toLowerCase().includes(q);
        return matchType && matchQuery;
      })
      .slice(0, 24);
  }, [entries, query, typeFilter]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query, typeFilter]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown" && results.length > 0) {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % results.length);
      } else if (e.key === "ArrowUp" && results.length > 0) {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + results.length) % results.length);
      } else if (e.key === "Enter" && results[selectedIndex]) {
        e.preventDefault();
        navigateTo(results[selectedIndex].href);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, results, selectedIndex]);

  const navigateTo = (href: string) => {
    onClose();
    setQuery("");
    router.push(href);
  };

  if (!isOpen) return null;

  const hasQuery = Boolean(query.trim()) || typeFilter !== "all";

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-14 sm:pt-20 px-4 bg-black/80 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-celestia-900 border border-gold-300/35 shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Search Input */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-gold-300/15 bg-celestia-950/90">
          <Search size={18} className="text-gold-300 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari cerita, karakter, senjata, artefak, boss, atau istilah (Zhongli, Signora, Irminsul)..."
            className="flex-1 bg-transparent text-sm text-parchment placeholder:text-parchment-muted focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="text-parchment-muted hover:text-parchment p-1"
            >
              <X size={15} />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-[11px] font-mono px-2 py-0.5 rounded bg-celestia-800 text-parchment-muted border border-gold-300/15 hover:text-parchment"
          >
            ESC
          </button>
        </div>

        {/* Filter Chips */}
        <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-gold-300/10 overflow-x-auto bg-celestia-900/95">
          {[
            "all",
            "Cerita",
            "Biografi",
            "Karakter",
            "Senjata",
            "Artefak",
            "Boss",
            "Teori",
            "Faksi",
            "Glosarium",
            "Kitab",
          ].map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border whitespace-nowrap transition-colors ${
                typeFilter === t
                  ? "bg-gold-400/20 text-gold-200 border-gold-400/60"
                  : "bg-celestia-950/70 text-parchment-muted border-gold-300/15 hover:text-gold-200"
              }`}
            >
              {t === "all" ? "Semua (695+)" : t}
            </button>
          ))}
        </div>

        {/* Body */}
        <div className="overflow-y-auto p-4 space-y-4">
          {loading ? (
            <div className="flex items-center justify-center py-12 gap-2 text-gold-300 text-sm">
              <Loader2 size={18} className="animate-spin" />
              <span>Memuat indeks pencarian Teyvat...</span>
            </div>
          ) : hasQuery ? (
            results.length > 0 ? (
              <div className="space-y-1.5">
                {results.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => navigateTo(item.href)}
                    onMouseEnter={() => setSelectedIndex(idx)}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-all flex items-center justify-between gap-3 ${
                      idx === selectedIndex
                        ? "bg-gold-400/15 border-gold-300/45"
                        : "bg-celestia-950/60 border-gold-300/10 hover:border-gold-300/25"
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.2 rounded border shrink-0 ${
                            TYPE_BADGE[item.type] ||
                            "bg-celestia-800 text-gold-300 border-gold-300/30"
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-sm font-bold text-parchment truncate">
                          {item.title}
                        </span>
                      </div>
                      <p className="text-xs text-parchment-muted truncate">
                        {item.subtitle}
                      </p>
                    </div>
                    <ArrowRight size={15} className="text-gold-300 shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              <div className="text-center py-10 text-parchment-muted text-sm">
                Tidak ada hasil untuk &ldquo;{query}&rdquo;. Coba kata kunci lain.
              </div>
            )
          ) : (
            <div className="space-y-5">
              {/* Saved Bookmarks */}
              <div>
                <h4 className="text-[11px] uppercase tracking-wider font-bold text-gold-300 mb-2 flex items-center gap-1.5">
                  <Bookmark size={13} /> Daftar Bacaan Tersimpan ({bookmarks.length})
                </h4>
                {bookmarks.length > 0 ? (
                  <div className="space-y-1.5">
                    {bookmarks.slice(0, 5).map((bm) => (
                      <button
                        key={bm.slug}
                        type="button"
                        onClick={() => navigateTo(`/lore/${bm.slug}`)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-celestia-950/75 hover:bg-celestia-800 border border-gold-300/15 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-semibold text-parchment truncate">
                            {bm.title}
                          </p>
                          <p className="text-[11px] text-parchment-muted">{bm.region}</p>
                        </div>
                        <ArrowRight size={14} className="text-gold-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-parchment-muted bg-celestia-950/50 p-3 rounded-xl border border-gold-300/10">
                    Belum ada lore tersimpan. Klik tombol <strong>Simpan Bookmark</strong> saat membaca cerita untuk menyimpannya di sini.
                  </p>
                )}
              </div>

              {/* Continue Reading History */}
              {history.length > 0 && (
                <div>
                  <h4 className="text-[11px] uppercase tracking-wider font-bold text-emerald-300 mb-2 flex items-center gap-1.5">
                    <Clock size={13} /> Lanjut Baca Terakhir
                  </h4>
                  <div className="space-y-1.5">
                    {history.slice(0, 4).map((h) => (
                      <button
                        key={h.slug}
                        type="button"
                        onClick={() => navigateTo(`/lore/${h.slug}`)}
                        className="w-full text-left px-3 py-2 rounded-xl bg-celestia-950/75 hover:bg-celestia-800 border border-emerald-400/20 flex items-center justify-between gap-3 transition-colors"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm font-semibold text-parchment truncate">
                            {h.title}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex-1 max-w-36 h-1.5 rounded-full bg-celestia-800 overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-emerald-400 to-gold-300 rounded-full"
                                style={{ width: `${Math.max(5, Math.min(100, h.progress))}%` }}
                              />
                            </div>
                            <span className="text-[10px] text-emerald-300 font-bold">
                              {h.progress}%
                            </span>
                          </div>
                        </div>
                        <ArrowRight size={14} className="text-emerald-300 shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Suggestions */}
              <div>
                <h4 className="text-[11px] uppercase tracking-wider font-bold text-parchment-muted mb-2 flex items-center gap-1.5">
                  <Sparkles size={12} className="text-gold-300" /> Pencarian Populer
                </h4>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Zhongli",
                    "Raiden",
                    "Crimson Witch",
                    "Signora",
                    "Irminsul",
                    "Snezhnaya",
                    "Descender",
                    "Mistsplitter",
                  ].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setQuery(kw)}
                      className="px-3 py-1 rounded-full text-xs bg-celestia-950 border border-gold-300/15 text-parchment-dim hover:text-gold-200 hover:border-gold-300/40 transition-colors"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Hints */}
        <div className="px-4 py-2.5 border-t border-gold-300/10 bg-celestia-950/80 flex items-center justify-between text-[11px] text-parchment-muted">
          <span>Gunakan ↑ ↓ untuk memilih, Enter untuk membuka</span>
          <span className="font-mono text-gold-300/80">Ctrl + K</span>
        </div>
      </div>
    </div>
  );
}
