"use client";

import { useState } from "react";
import Link from "next/link";
import timelineData from "@/data/timeline.json";
import {
  Clock,
  Sparkles,
  ChevronDown,
  ChevronUp,
  MapPin,
  Users,
  ArrowRight,
  Compass,
  BookOpen,
} from "lucide-react";

type EraFilter = "all" | "purba" | "archon-war" | "cataclysm" | "modern";

interface TimelineEvent {
  id: string;
  period: string;
  era: string;
  eraLabel: string;
  title: string;
  region: string;
  figures: string[];
  summary: string;
  details: string;
  relatedLink: string;
  relatedLabel: string;
}

const ERA_BADGE_STYLE: Record<string, string> = {
  purba: "bg-amber-500/15 text-gold-300 border-gold-400/40",
  "archon-war": "bg-emerald-500/15 text-emerald-300 border-emerald-400/40",
  cataclysm: "bg-purple-500/15 text-purple-300 border-purple-400/40",
  modern: "bg-sky-500/15 text-sky-300 border-sky-400/40",
};

export default function TimelinePage() {
  const [eraFilter, setEraFilter] = useState<EraFilter>("all");
  const [expandedId, setExpandedId] = useState<string | null>("era-naga-purba");

  const events = timelineData as TimelineEvent[];
  const filteredEvents =
    eraFilter === "all" ? events : events.filter((e) => e.era === eraFilter);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <header className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold-400/10 border border-gold-400/30 text-gold-300 text-xs font-semibold mb-3">
          <Clock size={14} />
          <span>Kronologi Kosmik Teyvat</span>
        </div>
        <h1
          className="text-3xl sm:text-5xl font-black text-parchment tracking-wide mb-3 glow-gold-text"
          style={{ fontFamily: "Cinzel, Georgia, serif" }}
        >
          Timeline Sejarah Teyvat
        </h1>
        <p className="text-parchment-dim text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
          Telusuri urutan kronologis peristiwa terbesar dunia Teyvat—dari kekuasaan Tujuh Penguasa Naga,
          kedatangan Phanes, Perang Archon, tragedi Cataclysm Khaenri&apos;ah 500 tahun lalu, hingga perjalanan Traveler menuju Snezhnaya.
        </p>
      </header>

      {/* Filter Era */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
        {[
          { key: "all", label: "Semua Era", count: events.length },
          {
            key: "purba",
            label: "Era Purba & Phanes",
            count: events.filter((e) => e.era === "purba").length,
          },
          {
            key: "archon-war",
            label: "Perang Archon",
            count: events.filter((e) => e.era === "archon-war").length,
          },
          {
            key: "cataclysm",
            label: "Khaenri'ah & Cataclysm",
            count: events.filter((e) => e.era === "cataclysm").length,
          },
          {
            key: "modern",
            label: "Perjalanan Traveler",
            count: events.filter((e) => e.era === "modern").length,
          },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setEraFilter(tab.key as EraFilter)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-2 ${
              eraFilter === tab.key
                ? "bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 font-bold shadow-lg shadow-gold-500/20"
                : "bg-celestia-800/80 text-parchment-dim hover:text-gold-200 border border-gold-300/15"
            }`}
          >
            <span>{tab.label}</span>
            <span
              className={`px-1.5 py-0.5 rounded-full text-[10px] ${
                eraFilter === tab.key
                  ? "bg-celestia-950/25 text-celestia-950 font-black"
                  : "bg-celestia-950 text-gold-300/80"
              }`}
            >
              {tab.count}
            </span>
          </button>
        ))}
      </div>

      {/* Vertical Timeline Spine */}
      <div className="relative pl-6 sm:pl-10 space-y-6 before:content-[''] before:absolute before:left-2.5 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-gold-400/80 before:via-gold-300/30 before:to-purple-400/40">
        {filteredEvents.map((ev, index) => {
          const isExpanded = expandedId === ev.id;
          return (
            <div key={ev.id} className="relative">
              {/* Node Dot */}
              <div
                className={`absolute -left-[22px] sm:-left-[31px] top-6 w-4 h-4 rounded-full border-2 transition-all ${
                  isExpanded
                    ? "bg-gold-300 border-gold-100 shadow-[0_0_16px_rgba(229,186,105,0.85)] scale-110"
                    : "bg-celestia-950 border-gold-400/70"
                }`}
              />

              <article
                className={`primogem-corner rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isExpanded
                    ? "bg-scroll-800 border-gold-300/45 shadow-xl shadow-gold-500/5"
                    : "bg-scroll-800/80 border-gold-300/15 hover:border-gold-300/35"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : ev.id)}
                  className="w-full text-left p-5 sm:p-6 flex items-start justify-between gap-4"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="text-[11px] font-black tracking-wider uppercase text-gold-300 bg-celestia-950/90 border border-gold-300/25 px-2.5 py-0.5 rounded-full">
                        {String(index + 1).padStart(2, "0")} • {ev.period}
                      </span>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                          ERA_BADGE_STYLE[ev.era] || "bg-celestia-800 text-gold-300 border-gold-300/30"
                        }`}
                      >
                        {ev.eraLabel}
                      </span>
                    </div>

                    <h2
                      className="text-lg sm:text-2xl font-bold text-gold-100 mb-2 leading-snug"
                      style={{ fontFamily: "Cinzel, Georgia, serif" }}
                    >
                      {ev.title}
                    </h2>

                    <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed">
                      {ev.summary}
                    </p>
                  </div>

                  <div className="shrink-0 w-9 h-9 rounded-xl bg-celestia-950/70 border border-gold-300/20 flex items-center justify-center text-gold-300 mt-1">
                    {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 border-t border-gold-300/15 bg-celestia-950/40 space-y-4">
                    <p className="text-sm text-parchment leading-relaxed">
                      {ev.details}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div className="p-3 rounded-xl bg-celestia-950/80 border border-gold-300/10">
                        <span className="flex items-center gap-1.5 text-gold-300 font-semibold mb-1">
                          <MapPin size={13} /> Wilayah Terkait
                        </span>
                        <span className="text-parchment-dim">{ev.region}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-celestia-950/80 border border-gold-300/10">
                        <span className="flex items-center gap-1.5 text-gold-300 font-semibold mb-1">
                          <Users size={13} /> Tokoh Kunci
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {ev.figures.map((fig) => (
                            <span
                              key={fig}
                              className="px-2 py-0.5 rounded-md bg-celestia-800 text-parchment text-[11px] border border-gold-300/15"
                            >
                              {fig}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-[11px] text-parchment-muted flex items-center gap-1.5">
                        <Sparkles size={12} className="text-gold-300" />
                        Arsip Kronologi Kanonik Irminsul
                      </span>
                      <Link
                        href={ev.relatedLink}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold-400/15 hover:bg-gold-400/25 border border-gold-300/35 text-gold-200 text-xs font-bold transition-colors"
                      >
                        <BookOpen size={13} />
                        <span>{ev.relatedLabel}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>

      {/* Bottom Cross-Nav */}
      <div className="mt-14 p-6 rounded-2xl bg-celestia-900/80 border border-gold-300/20 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-gold-400/15 border border-gold-300/30 flex items-center justify-center text-gold-300">
            <Compass size={22} />
          </div>
          <div>
            <h3 className="text-base font-bold text-gold-200">
              Ingin Memahami Istilah seperti Descender, Gnosis, atau Irminsul?
            </h3>
            <p className="text-xs text-parchment-muted">
              Pelajari faksi besar Teyvat dan kamus kosmologi lengkap di halaman Glosarium.
            </p>
          </div>
        </div>
        <Link
          href="/glosarium"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 font-bold text-xs sm:text-sm hover:from-gold-400 hover:to-gold-300 transition-all shrink-0"
        >
          Buka Glosarium &amp; Faksi →
        </Link>
      </div>
    </div>
  );
}
