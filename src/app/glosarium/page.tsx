"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import glossaryData from "@/data/glossary-factions.json";
import {
  Sparkles,
  Search,
  Users,
  BookMarked,
  Shield,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Clock,
} from "lucide-react";

interface FactionMember {
  rank: string;
  name: string;
  note: string;
}

interface FactionItem {
  id: string;
  name: string;
  subtitle: string;
  region: string;
  alignment: string;
  accent: string;
  summary: string;
  members: FactionMember[];
}

interface TermItem {
  id: string;
  term: string;
  category: string;
  short: string;
  explanation: string;
}

const ACCENT_BORDER: Record<string, string> = {
  cyan: "border-cyan-400/35 hover:border-cyan-300/60",
  gold: "border-gold-400/40 hover:border-gold-300/70",
  purple: "border-purple-400/35 hover:border-purple-300/60",
  crimson: "border-rose-400/35 hover:border-rose-300/60",
  indigo: "border-indigo-400/35 hover:border-indigo-300/60",
  amber: "border-amber-400/40 hover:border-amber-300/70",
};

export default function GlossaryPage() {
  const [activeTab, setActiveTab] = useState<"factions" | "terms">("factions");
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [expandedFactions, setExpandedFactions] = useState<Record<string, boolean>>({
    "fatui-harbingers": true,
    "the-seven": true,
  });

  const factions = glossaryData.factions as FactionItem[];
  const terms = glossaryData.terms as TermItem[];

  const termCategories = useMemo(
    () => Array.from(new Set(terms.map((t) => t.category))),
    [terms]
  );

  const filteredFactions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return factions;
    return factions.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.subtitle.toLowerCase().includes(q) ||
        f.summary.toLowerCase().includes(q) ||
        f.members.some(
          (m) =>
            m.name.toLowerCase().includes(q) ||
            m.rank.toLowerCase().includes(q) ||
            m.note.toLowerCase().includes(q)
        )
    );
  }, [factions, search]);

  const filteredTerms = useMemo(() => {
    const q = search.trim().toLowerCase();
    return terms.filter((t) => {
      const matchCat = selectedCategory === "all" || t.category === selectedCategory;
      const matchQuery =
        !q ||
        t.term.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q) ||
        t.explanation.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [terms, search, selectedCategory]);

  const toggleFaction = (id: string) => {
    setExpandedFactions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <header className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-300 text-xs font-semibold mb-3">
          <Sparkles size={14} />
          <span>Kamus Kosmologi &amp; Struktur Kekuasaan Teyvat</span>
        </div>
        <h1
          className="text-3xl sm:text-5xl font-black text-parchment tracking-wide mb-3 glow-gold-text"
          style={{ fontFamily: "Cinzel, Georgia, serif" }}
        >
          Faksi &amp; Glosarium Teyvat
        </h1>
        <p className="text-parchment-dim text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Panduan lengkap mengenal organisasi paling berpengaruh di Teyvat—mulai dari Eleven Fatui Harbingers,
          Hexenzirkel, hingga Five Sinners—beserta kamus istilah kosmologi resmi.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
        <button
          onClick={() => setActiveTab("factions")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === "factions"
              ? "bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 shadow-lg shadow-gold-500/20"
              : "bg-celestia-800/80 text-parchment-dim hover:text-gold-200 border border-gold-300/15"
          }`}
        >
          <Users size={16} />
          <span>Faksi &amp; Organisasi ({factions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("terms")}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
            activeTab === "terms"
              ? "bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 shadow-lg shadow-gold-500/20"
              : "bg-celestia-800/80 text-parchment-dim hover:text-gold-200 border border-gold-300/15"
          }`}
        >
          <BookMarked size={16} />
          <span>Kamus Istilah Lore ({terms.length})</span>
        </button>
      </div>

      {/* Search & Filter */}
      <div className="bg-celestia-900/70 border border-gold-300/15 rounded-2xl p-4 mb-8 space-y-3">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-parchment-muted"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              activeTab === "factions"
                ? "Cari nama faksi atau anggota (contoh: Dottore, Capitano, Alice, Rhinedottir)..."
                : "Cari istilah kosmologi (contoh: Descender, Gnosis, Irminsul, Firmament)..."
            }
            className="w-full pl-10 pr-4 py-2.5 bg-celestia-950 border border-gold-300/20 rounded-xl text-sm text-parchment placeholder:text-parchment-muted focus:outline-none focus:border-gold-400/60"
          />
        </div>

        {activeTab === "terms" && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory("all")}
              className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                selectedCategory === "all"
                  ? "bg-gold-400/20 text-gold-200 border-gold-400/50"
                  : "bg-celestia-950 text-parchment-muted border-gold-300/15 hover:text-gold-300"
              }`}
            >
              Semua Topik
            </button>
            {termCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-xs font-semibold border transition-colors ${
                  selectedCategory === cat
                    ? "bg-gold-400/20 text-gold-200 border-gold-400/50"
                    : "bg-celestia-950 text-parchment-muted border-gold-300/15 hover:text-gold-300"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* TAB 1: FACTIONS */}
      {activeTab === "factions" && (
        <div className="space-y-6">
          {filteredFactions.map((faction) => {
            const isOpen = Boolean(expandedFactions[faction.id] || search.trim());
            return (
              <section
                key={faction.id}
                className={`primogem-corner rounded-2xl bg-scroll-800 border transition-all overflow-hidden ${
                  ACCENT_BORDER[faction.accent] || "border-gold-300/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaction(faction.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-celestia-950 text-gold-300 border border-gold-300/25">
                        {faction.region}
                      </span>
                      <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-celestia-800 text-parchment-muted border border-celestia-600">
                        {faction.alignment}
                      </span>
                    </div>
                    <h2
                      className="text-xl sm:text-2xl font-black text-gold-200 mb-1"
                      style={{ fontFamily: "Cinzel, Georgia, serif" }}
                    >
                      {faction.name}
                    </h2>
                    <p className="text-xs text-gold-300/80 italic mb-2">{faction.subtitle}</p>
                    <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed">
                      {faction.summary}
                    </p>
                  </div>

                  <div className="shrink-0 flex flex-col items-end gap-1">
                    <span className="w-9 h-9 rounded-xl bg-celestia-950/80 border border-gold-300/20 flex items-center justify-center text-gold-300">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                    <span className="text-[10px] text-parchment-muted">
                      {faction.members.length} Tokoh
                    </span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-3 border-t border-gold-300/15 bg-celestia-950/45">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-gold-300 mb-3 flex items-center gap-1.5">
                      <Shield size={13} /> Daftar Tokoh &amp; Peringkat
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {faction.members.map((m) => (
                        <div
                          key={`${faction.id}-${m.name}`}
                          className="p-3.5 rounded-xl bg-celestia-950/90 border border-gold-300/15 hover:border-gold-300/35 transition-colors"
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-gold-400/15 text-gold-300 border border-gold-300/30">
                              {m.rank}
                            </span>
                          </div>
                          <h4 className="text-sm font-bold text-parchment mb-1">{m.name}</h4>
                          <p className="text-xs text-parchment-muted leading-relaxed">{m.note}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}

      {/* TAB 2: GLOSSARY TERMS */}
      {activeTab === "terms" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filteredTerms.map((item) => (
            <article
              key={item.id}
              className="primogem-corner rounded-2xl bg-scroll-800 border border-gold-300/15 hover:border-gold-300/40 p-5 sm:p-6 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-gold-400/15 text-gold-300 border border-gold-300/30">
                    {item.category}
                  </span>
                </div>
                <h2
                  className="text-lg sm:text-xl font-bold text-gold-200 mb-2"
                  style={{ fontFamily: "Cinzel, Georgia, serif" }}
                >
                  {item.term}
                </h2>
                <p className="text-xs sm:text-sm text-gold-100/90 font-medium mb-3 bg-celestia-950/70 p-3 rounded-xl border border-gold-300/10">
                  {item.short}
                </p>
                <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed">
                  {item.explanation}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Bottom Cross-Nav */}
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link
          href="/timeline"
          className="p-5 rounded-2xl bg-celestia-900/80 border border-gold-300/15 hover:border-gold-300/40 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <Clock size={20} className="text-gold-300" />
            <div>
              <h3 className="text-sm font-bold text-parchment group-hover:text-gold-200">
                Timeline Sejarah Teyvat
              </h3>
              <p className="text-xs text-parchment-muted">
                Lihat urutan peristiwa dari Era Purba hingga Snezhnaya
              </p>
            </div>
          </div>
          <ArrowRight size={16} className="text-gold-300 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          href="/perpustakaan"
          className="p-5 rounded-2xl bg-celestia-900/80 border border-gold-300/15 hover:border-gold-300/40 transition-all flex items-center justify-between group"
        >
          <div className="flex items-center gap-3">
            <BookMarked size={20} className="text-emerald-300" />
            <div>
              <h3 className="text-sm font-bold text-parchment group-hover:text-gold-200">
                Perpustakaan Kitab &amp; Boss
              </h3>
              <p className="text-xs text-parchment-muted">
                Baca kitab terlarang &amp; profil 62 Boss Teyvat
              </p>
            </div>
          </div>
          <ArrowRight size={16} className="text-gold-300 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
