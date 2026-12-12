"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Search,
  Database,
  BookOpen,
  ArrowRight,
  Film,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

interface Scene {
  id: string;
  shortName: string;
  regionTag: string;
  atmosphere: string;
  videoSrc: string;
  poster: string;
}

const SCENES: Scene[] = [
  {
    id: "scene-1",
    shortName: "Natlan & Fontaine",
    regionTag: "Babak Perang & Keadilan",
    atmosphere: "Kobaran Api Suci Night Kingdom & Samudera Primordial Fontaine",
    videoSrc: "/media/teyvat-scene-1.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-2",
    shortName: "Liyue & Mondstadt",
    regionTag: "Babak Kontrak & Kebebasan",
    atmosphere: "Cahaya Ribuan Lentera Pelabuhan Liyue & Semilir Angin Anemo",
    videoSrc: "/media/teyvat-scene-2.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-3",
    shortName: "Inazuma & Sumeru",
    regionTag: "Babak Keabadian & Irminsul",
    atmosphere: "Kilatan Petir Tenshukaku & Memori Agung Pohon Dunia Irminsul",
    videoSrc: "/media/teyvat-scene-3.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-4",
    shortName: "Festival Lentera",
    regionTag: "Malam Perayaan Teyvat",
    atmosphere: "Gemilang Malam Perayaan Para Adepti & Harapan Manusia Fana",
    videoSrc: "/media/teyvat-scene-4.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-5",
    shortName: "Jejak Bintang Utara",
    regionTag: "Perbatasan Salju & Rembulan",
    atmosphere: "Misteri Perbatasan Dingin Menuju Snezhnaya & Takdir Langit Palsu",
    videoSrc: "/media/teyvat-scene-5.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-6",
    shortName: "Cakrawala Pengelana",
    regionTag: "Melintasi Lautan Bintang",
    atmosphere: "Perjalanan Sang Descender Menyingkap Kebenaran Dunia Teyvat",
    videoSrc: "/media/teyvat-scene-6.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
];

const AUTO_ROTATE_MS = 7500;
const CROSSFADE_MS = 1150;

export default function HeroCinematicBanner() {
  // Base visible video layer
  const [activeIdx, setActiveIdx] = useState(0);
  // Incoming video layer during smooth crossfade
  const [incomingIdx, setIncomingIdx] = useState<number | null>(null);
  const [incomingReady, setIncomingReady] = useState(false);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const activeVideoRef = useRef<HTMLVideoElement>(null);
  const incomingVideoRef = useRef<HTMLVideoElement>(null);
  const fadeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const committedIncomingRef = useRef<number | null>(null);

  // Displayed UI index reflects the incoming target immediately for snappy feedback
  const displayIdx = incomingIdx !== null ? incomingIdx : activeIdx;
  const currentScene = SCENES[displayIdx];
  const preloadNextIdx = (displayIdx + 1) % SCENES.length;

  const startTransitionTo = useCallback(
    (targetIdx: number) => {
      const normalized = (targetIdx + SCENES.length) % SCENES.length;
      if (normalized === activeIdx && incomingIdx === null) return;
      if (normalized === incomingIdx) return;

      if (fadeTimerRef.current) {
        clearTimeout(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }

      committedIncomingRef.current = null;
      setProgress(0);
      setIncomingReady(false);
      setIncomingIdx(normalized);
    },
    [activeIdx, incomingIdx]
  );

  // Trigger smooth crossfade once incoming video buffer has decoded first frame
  const commitIncomingReady = useCallback(() => {
    if (incomingIdx === null) return;
    if (committedIncomingRef.current === incomingIdx) return;
    committedIncomingRef.current = incomingIdx;

    setIncomingReady(true);
    if (incomingVideoRef.current && isPlaying) {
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
  }, [incomingIdx, isPlaying]);

  // Safety fallback in case browser delays onCanPlay event on background tab
  useEffect(() => {
    if (incomingIdx === null || incomingReady) return;
    const safety = setTimeout(() => {
      commitIncomingReady();
    }, 900);
    return () => clearTimeout(safety);
  }, [incomingIdx, incomingReady, commitIncomingReady]);

  // Sync play/pause & mute state across both video layers
  useEffect(() => {
    [activeVideoRef.current, incomingVideoRef.current].forEach((v) => {
      if (!v) return;
      v.muted = isMuted;
      if (isPlaying) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
    });
  }, [isPlaying, isMuted, activeIdx, incomingIdx]);

  // Auto-advance timer with smooth progress bar (pauses while crossfading)
  useEffect(() => {
    if (!isPlaying || incomingIdx !== null) return;
    const stepMs = 60;
    const totalSteps = AUTO_ROTATE_MS / stepMs;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      setProgress(Math.min(100, (step / totalSteps) * 100));
      if (step >= totalSteps) {
        clearInterval(interval);
        startTransitionTo((activeIdx + 1) % SCENES.length);
      }
    }, stepMs);

    return () => clearInterval(interval);
  }, [isPlaying, activeIdx, incomingIdx, startTransitionTo]);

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
    <section className="relative w-full min-h-[88vh] sm:min-h-[91vh] flex flex-col justify-between overflow-hidden bg-[#060B16] border-b border-gold-300/20">
      {/* ── Top Auto-Rotate Progress Strip ── */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-black/45 z-30">
        <div
          className="h-full bg-gradient-to-r from-gold-400 via-gold-300 to-teal-200 transition-[width] duration-75 ease-linear"
          style={{ width: `${incomingIdx !== null ? 100 : progress}%` }}
        />
      </div>

      {/* ── Full-Screen Dual-Buffer Video Background (Smooth Crossfade + Ken Burns) ── */}
      <div className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none">
        {/* Layer A: Active Base Video */}
        <video
          key={`base-${SCENES[activeIdx].id}`}
          ref={activeVideoRef}
          src={SCENES[activeIdx].videoSrc}
          poster={SCENES[activeIdx].poster}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[8000ms] ease-out scale-[1.03]"
        />

        {/* Layer B: Incoming Crossfade Video (fades + unblurs + scales smoothly over Layer A) */}
        {incomingIdx !== null && (
          <video
            key={`incoming-${SCENES[incomingIdx].id}`}
            ref={incomingVideoRef}
            src={SCENES[incomingIdx].videoSrc}
            autoPlay
            loop
            muted={isMuted}
            playsInline
            onLoadedData={commitIncomingReady}
            onCanPlay={commitIncomingReady}
            style={{
              transition: `opacity ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), transform ${CROSSFADE_MS}ms cubic-bezier(0.22, 1, 0.36, 1), filter ${CROSSFADE_MS}ms ease-out`,
              opacity: incomingReady ? 1 : 0,
              transform: incomingReady ? "scale(1.02)" : "scale(1.08)",
              filter: incomingReady ? "blur(0px)" : "blur(10px)",
            }}
            className="absolute inset-0 w-full h-full object-cover object-center z-10"
          />
        )}

        {/* Hidden Metadata Preloader for Next Scene so transitions fire with 0 lag */}
        <video
          key={`preload-${SCENES[preloadNextIdx].id}`}
          src={SCENES[preloadNextIdx].videoSrc}
          preload="metadata"
          muted
          playsInline
          className="hidden"
        />

        {/* Multi-Layered Cinematic Overlay: Clear Text Readability + Seamless Bottom Blend */}
        <div className="absolute inset-0 z-20 bg-gradient-to-r from-[#050A14]/88 via-[#050A14]/55 to-[#050A14]/30" />
        <div className="absolute inset-0 z-20 bg-gradient-to-t from-celestia-900 via-[#050A14]/30 to-[#050A14]/55" />
      </div>

      {/* ── Top Bar Inside Hero: Dynamic Animated Scene Badge & Playback Controls ── */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 flex items-center justify-between gap-3 flex-wrap">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScene.id}
            initial={{ opacity: 0, y: -8, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 8, filter: "blur(4px)" }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-xs font-semibold text-teal-200 shadow-lg max-w-full"
          >
            <Film size={13} className="text-teal-300 shrink-0" />
            <span className="font-bold tracking-wide truncate">
              {currentScene.regionTag}
            </span>
            <span className="hidden md:inline text-white/35">•</span>
            <span className="hidden md:inline text-slate-200/90 truncate">
              {currentScene.atmosphere}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Video Controls (Prev / Play-Pause / Mute / Next) */}
        <div className="flex items-center gap-1 bg-black/55 backdrop-blur-md p-1 rounded-full border border-white/15 shadow-lg">
          <button
            type="button"
            onClick={() => startTransitionTo(displayIdx - 1)}
            className="p-1.5 rounded-full text-slate-200 hover:text-white hover:bg-white/15 transition-colors"
            title="Video Sebelumnya"
            aria-label="Video Sebelumnya"
          >
            <ChevronLeft size={15} />
          </button>

          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-white hover:bg-white/15 text-xs font-bold transition-colors"
            title={isPlaying ? "Jeda Rotasi Video" : "Putar Video"}
          >
            {isPlaying ? (
              <>
                <Pause size={13} className="text-teal-300" />
                <span className="hidden sm:inline">Jeda</span>
              </>
            ) : (
              <>
                <Play size={13} className="text-teal-300 fill-teal-300" />
                <span className="hidden sm:inline">Putar</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsMuted((m) => !m)}
            className="p-1.5 rounded-full text-slate-200 hover:text-white hover:bg-white/15 transition-colors"
            title={isMuted ? "Buka Suara Video" : "Bisukan Video"}
            aria-label={isMuted ? "Buka Suara Video" : "Bisukan Video"}
          >
            {isMuted ? (
              <VolumeX size={14} className="text-slate-300" />
            ) : (
              <Volume2 size={14} className="text-emerald-300" />
            )}
          </button>

          <button
            type="button"
            onClick={() => startTransitionTo(displayIdx + 1)}
            className="p-1.5 rounded-full text-slate-200 hover:text-white hover:bg-white/15 transition-colors"
            title="Video Berikutnya"
            aria-label="Video Berikutnya"
          >
            <ChevronRight size={15} />
          </button>
        </div>
      </div>

      {/* ── Center Overlay Content: Main Title, Instant Search, CTAs & Stats Over Video ── */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-auto py-10 sm:py-14">
        <div className="max-w-2xl space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-400/15 backdrop-blur-md border border-teal-300/35 text-teal-200 text-xs font-bold">
            <Sparkles size={13} />
            <span>Portal Ensiklopedia &amp; Arsip Genshin Impact Indonesia</span>
          </div>

          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.12] drop-shadow-[0_4px_24px_rgba(0,0,0,0.65)]">
            Jelajahi Sejarah,{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-200 via-cyan-200 to-amber-200">
              126 Karakter
            </span>{" "}
            &amp; Misteri Dunia Teyvat
          </h1>

          {/* Smooth Animated Sub-caption synced with Video Scene */}
          <p className="text-sm sm:text-base lg:text-lg text-slate-200/95 leading-relaxed drop-shadow-[0_2px_12px_rgba(0,0,0,0.75)]">
            Baca ringkasan kronologis Archon Quest, dengarkan rekaman suara karakter Jepang &amp; Narator AI,
            serta telusuri 256 senjata, 63 set artefak, kuliner, hingga 62 boss Teyvat.
          </p>

          {/* Frosted Glass Search Trigger Over Video */}
          <button
            type="button"
            onClick={triggerGlobalSearch}
            className="w-full max-w-xl flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-black/55 hover:bg-black/70 backdrop-blur-xl border border-white/20 hover:border-teal-300/60 shadow-2xl transition-all text-left group"
          >
            <span className="flex items-center gap-3 text-xs sm:text-sm text-slate-200/90 group-hover:text-white truncate">
              <Search size={17} className="text-teal-300 shrink-0" />
              <span className="truncate">
                Cari karakter, senjata, artefak, atau istilah lore...
              </span>
            </span>
            <kbd className="hidden sm:inline-block shrink-0 text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-white/10 text-teal-200 border border-white/15">
              Ctrl + K
            </kbd>
          </button>

          {/* Primary CTA Buttons */}
          <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 pt-1">
            <Link
              href="/database"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-400 to-cyan-400 hover:from-teal-300 hover:to-cyan-300 text-slate-950 font-extrabold text-sm shadow-xl shadow-teal-500/25 transition-all"
            >
              <Database size={16} />
              <span>Buka Database (1.7K+ Item)</span>
              <ArrowRight size={15} />
            </Link>

            <Link
              href="/katalog"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-black/55 hover:bg-black/75 backdrop-blur-md text-white border border-white/25 hover:border-teal-300/50 font-bold text-sm transition-all shadow-lg"
            >
              <BookOpen size={16} className="text-teal-300" />
              <span>Katalog Cerita &amp; Audio</span>
            </Link>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar Inside Hero: 6-Video Interactive Scene Switcher + Scroll Cue ── */}
      <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pb-6 sm:pb-8 space-y-4">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {SCENES.map((s, idx) => {
            const isSelected = displayIdx === idx;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => startTransitionTo(idx)}
                className={`relative shrink-0 px-3.5 py-2 rounded-xl text-left backdrop-blur-md border transition-all overflow-hidden min-w-[138px] sm:min-w-[156px] ${
                  isSelected
                    ? "bg-black/75 border-teal-300/70 text-white shadow-lg shadow-teal-500/15"
                    : "bg-black/45 hover:bg-black/65 border-white/15 text-slate-300 hover:text-white"
                }`}
              >
                <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-300/90">
                  Video 0{idx + 1}
                </span>
                <span className="block text-xs font-extrabold truncate mt-0.5">
                  {s.shortName}
                </span>
                {isSelected && (
                  <span
                    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-teal-300 to-cyan-200 transition-[width] duration-75"
                    style={{ width: `${incomingIdx !== null ? 100 : progress}%` }}
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-between text-xs text-slate-300/80">
          <span className="hidden sm:inline">
            ✦ 6 latar sinematik Teyvat berganti otomatis dengan transisi crossfade halus
          </span>
          <button
            type="button"
            onClick={scrollToContent}
            className="inline-flex items-center gap-1.5 text-teal-200 hover:text-white font-bold transition-colors ml-auto sm:ml-0"
          >
            <span>Gulir ke Pusat Ensiklopedia</span>
            <ChevronDown size={15} className="animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
