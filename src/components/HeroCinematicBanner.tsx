"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Sparkles,
  Search,
  Database,
  BookOpen,
  ArrowRight,
  ChevronDown,
} from "lucide-react";

const VIDEO_SCENES = [
  "/media/teyvat-scene-1.webm",
  "/media/teyvat-scene-2.webm",
  "/media/teyvat-scene-3.webm",
  "/media/teyvat-scene-4.webm",
  "/media/teyvat-scene-5.webm",
  "/media/teyvat-scene-6.webm",
];

const HERO_POSTER = "/media/teyvat-hero-poster.webp";
const AUTO_ROTATE_MS = 8000;
const CROSSFADE_MS = 1300;

export default function HeroCinematicBanner() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [incomingIdx, setIncomingIdx] = useState<number | null>(null);
  const [incomingReady, setIncomingReady] = useState(false);

  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const incomingVideoRef = useRef<HTMLVideoElement>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const committedIncomingRef = useRef<number | null>(null);

  const displayIdx = incomingIdx !== null ? incomingIdx : activeIdx;
  const preloadNextIdx = (displayIdx + 1) % VIDEO_SCENES.length;

  const startTransitionTo = useCallback(
    (targetIdx: number) => {
      const normalized = (targetIdx + VIDEO_SCENES.length) % VIDEO_SCENES.length;
      if (normalized === activeIdx && incomingIdx === null) return;
      if (normalized === incomingIdx) return;

      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }

      committedIncomingRef.current = null;
      setIncomingReady(false);
      setIncomingIdx(normalized);
    },
    [activeIdx, incomingIdx]
  );

  const commitIncomingReady = useCallback(() => {
    if (incomingIdx === null) return;
    if (committedIncomingRef.current === incomingIdx) return;
    committedIncomingRef.current = incomingIdx;

    setIncomingReady(true);
    if (incomingVideoRef.current) {
      incomingVideoRef.current.play().catch(() => {});
    }

    if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    const targetToCommit = incomingIdx;
    fadeTimerRef.current = setTimeout(() => {
      setActiveIdx(targetToCommit);
      setIncomingIdx(null);
      setIncomingReady(false);
      committedIncomingRef.current = null;
    }, CROSSFADE_MS);
  }, [incomingIdx]);

  // Safety fallback if browser delays onCanPlay on background tab
  useEffect(() => {
    if (incomingIdx === null || incomingReady) return;
    const safety = setTimeout(() => {
      commitIncomingReady();
    }, 950);
    return () => clearTimeout(safety);
  }, [incomingIdx, incomingReady, commitIncomingReady]);

  // Automatic silent background rotation
  useEffect(() => {
    if (incomingIdx !== null) return;
    const timer = setTimeout(() => {
      startTransitionTo((activeIdx + 1) % VIDEO_SCENES.length);
    }, AUTO_ROTATE_MS);
    return () => clearTimeout(timer);
  }, [activeIdx, incomingIdx, startTransitionTo]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) clearTimeout(fadeTimerRef.current);
    };
  }, []);

  const triggerGlobalSearch = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("teyvat-open-search"));
    }
  };

  const scrollToContent = () => {
    const el = document.getElementById("arsip-konten");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative w-full min-h-[86vh] sm:min-h-[90vh] flex flex-col items-center justify-center overflow-hidden bg-[#060B16] border-b border-gold-300/15">
      {/* ── Full-Screen Dual-Buffer Video Background (Auto Crossfade Tanpa Indikator Loading) ── */}
      <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
        {/* Layer A: Active Base Video */}
        <video
          key={`base-${activeIdx}`}
          ref={activeVideoRef}
          src={VIDEO_SCENES[activeIdx]}
          poster={HERO_POSTER}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.03]"
        />

        {/* Layer B: Incoming Smooth Crossfade Video */}
        {incomingIdx !== null && (
          <video
            key={`incoming-${incomingIdx}`}
            ref={incomingVideoRef}
            src={VIDEO_SCENES[incomingIdx]}
            autoPlay
            loop
            muted
            playsInline
            onLoadedData={commitIncomingReady}
            onCanPlay={commitIncomingReady}
            style={{
              transition: `opacity ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), filter ${CROSSFADE_MS}ms ease-out`,
              opacity: incomingReady ? 1 : 0,
              transform: incomingReady ? "scale(1.02)" : "scale(1.07)",
              filter: incomingReady ? "blur(0px)" : "blur(8px)",
            }}
            className="absolute inset-0 w-full h-full object-cover object-center z-10"
          />
        )}

        {/* Hidden Preloader for Next Video */}
        <video
          key={`preload-${preloadNextIdx}`}
          src={VIDEO_SCENES[preloadNextIdx]}
          preload="metadata"
          muted
          playsInline
          className="hidden"
        />

        {/* Symmetrical Centered Vignette Overlay for Crisp Center Readability */}
        <div className="absolute inset-0 z-20 bg-[#050A14]/50" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-celestia-900 via-transparent to-[#050A14]/60" />
      </div>

      {/* ── Centered Symmetric Hero Content ── */}
      <div className="relative z-30 max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-teal-300/35 text-teal-200 text-xs font-bold mb-6 shadow-lg">
          <Sparkles size={13} className="text-teal-300 shrink-0" />
          <span>Portal Ensiklopedia &amp; Arsip Genshin Impact Indonesia</span>
        </div>

        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.14] mb-5 drop-shadow-[0_4px_24px_rgba(0,0,0,0.75)]">
          Jelajahi Sejarah,{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-200 to-amber-200">
            126 Karakter
          </span>{" "}
          &amp; Misteri Dunia Teyvat
        </h1>

        <p className="text-sm sm:text-base lg:text-lg text-slate-100/95 max-w-2xl mx-auto leading-relaxed mb-8 drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
          Baca ringkasan kronologis Archon Quest, biografi masa lalu tiap karakter,
          serta telusuri ensiklopedia 256 senjata, 63 set artefak, kuliner, hingga 62 boss Teyvat.
        </p>

        {/* Centered Frosted Glass Search Bar */}
        <button
          type="button"
          onClick={triggerGlobalSearch}
          className="w-full max-w-xl mx-auto flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 rounded-2xl bg-black/55 hover:bg-black/75 backdrop-blur-xl border border-white/25 hover:border-teal-300/60 shadow-2xl transition-all text-left group mb-7"
        >
          <span className="flex items-center gap-3 text-xs sm:text-sm text-slate-200 group-hover:text-white truncate">
            <Search size={17} className="text-teal-300 shrink-0" />
            <span className="truncate">
              Cari karakter, senjata, artefak, atau istilah lore...
            </span>
          </span>
          <kbd className="hidden sm:inline-block shrink-0 text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-white/10 text-teal-200 border border-white/15">
            Ctrl + K
          </kbd>
        </button>

        {/* Centered Symmetric CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto max-w-md sm:max-w-none mx-auto">
          <Link
            href="/database"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-extrabold text-sm shadow-xl shadow-teal-500/25 transition-all"
          >
            <Database size={16} />
            <span>Buka Database (1.7K+ Item)</span>
            <ArrowRight size={15} />
          </Link>

          <Link
            href="/katalog"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-black/55 hover:bg-black/75 backdrop-blur-md text-white border border-white/25 hover:border-teal-300/50 font-bold text-sm transition-all shadow-lg"
          >
            <BookOpen size={16} className="text-teal-300" />
            <span>Katalog Cerita &amp; Biografi</span>
          </Link>
        </div>
      </div>

      {/* ── Minimal Centered Scroll Down Cue ── */}
      <button
        type="button"
        onClick={scrollToContent}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-30 inline-flex flex-col items-center gap-1 text-slate-200/80 hover:text-white text-xs font-semibold transition-colors cursor-pointer"
        aria-label="Gulir ke bawah"
      >
        <span className="text-[11px] tracking-wider uppercase">Jelajahi Arsip</span>
        <ChevronDown size={17} className="animate-bounce text-teal-300" />
      </button>
    </section>
  );
}
