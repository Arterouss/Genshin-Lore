"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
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
} from "lucide-react";

interface Scene {
  id: string;
  shortName: string;
  tag: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  poster: string;
}

const SCENES: Scene[] = [
  {
    id: "scene-1",
    shortName: "Natlan & Fontaine",
    tag: "Perang & Keadilan",
    title: "Kobaran Api Suci & Rahasia Samudera Primordial",
    subtitle: "Perjuangan pahlawan Natlan di Night Kingdom dan pengorbanan 500 tahun Focalors di Fontaine.",
    videoSrc: "/media/teyvat-scene-1.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-2",
    shortName: "Liyue & Mondstadt",
    tag: "Kontrak & Kebebasan",
    title: "Lentera Pelabuhan Liyue & Nyanyian Angin",
    subtitle: "Warisan ribuan tahun Rex Lapis dan semilir angin kebebasan Barbatos.",
    videoSrc: "/media/teyvat-scene-2.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-3",
    shortName: "Inazuma & Sumeru",
    tag: "Keabadian & Irminsul",
    title: "Petir Tenshukaku & Akar Pohon Dunia Irminsul",
    subtitle: "Dari isolasi keabadian Raiden Ei hingga terkuaknya rahasia Langit Palsu di Sumeru.",
    videoSrc: "/media/teyvat-scene-3.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-4",
    shortName: "Celestia & Takdir",
    tag: "Pengembara Bintang",
    title: "Gerbang Langit Celestia & Jejak Sang Kembaran",
    subtitle: "Awal mula perjalanan melintasi tujuh bangsa demi menemukan kebenaran dunia Teyvat.",
    videoSrc: "/media/teyvat-hero.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
];

const AUTO_ROTATE_MS = 6500;

export default function HeroCinematicBanner() {
  const [currentSceneIdx, setCurrentSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  const scene = SCENES[currentSceneIdx];

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.load();
      if (isPlaying) {
        videoRef.current.play().catch(() => {});
      }
    }
    setProgress(0);
  }, [currentSceneIdx]);

  useEffect(() => {
    if (!isPlaying) return;
    const intervalTime = 65;
    const totalSteps = AUTO_ROTATE_MS / intervalTime;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setProgress((step / totalSteps) * 100);
      if (step >= totalSteps) {
        step = 0;
        setCurrentSceneIdx((prev) => (prev + 1) % SCENES.length);
        setProgress(0);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isPlaying, currentSceneIdx]);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const triggerGlobalSearch = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("teyvat-open-search"));
    }
  };

  return (
    <section className="relative overflow-hidden border-b border-gold-300/15 bg-gradient-to-b from-celestia-950 via-celestia-900 to-celestia-900">
      {/* Subtle Modern Ambient Mesh Glow */}
      <div className="absolute -top-28 -left-24 w-96 h-96 rounded-full bg-gold-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-28 right-0 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* ── Left Column: Editorial Headline, Instant Search & Primary Actions ── */}
          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gold-400/12 border border-gold-300/30 text-gold-300 text-xs font-bold">
              <Sparkles size={13} />
              <span>Portal Ensiklopedia &amp; Arsip Genshin Impact Indonesia</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-parchment leading-[1.15]">
              Jelajahi Sejarah,{" "}
              <span className="text-gold-300">126 Karakter</span> &amp; Misteri Dunia Teyvat
            </h1>

            <p className="text-sm sm:text-base text-parchment-dim leading-relaxed max-w-xl">
              Baca ringkasan kronologis Archon Quest, dengarkan suara karakter bahasa Jepang &amp; Narator AI,
              atau telusuri database lengkap senjata, kuliner, set artefak, hingga 62 boss dalam satu tempat yang bersih dan cepat.
            </p>

            {/* Instant Search Bar Trigger */}
            <button
              type="button"
              onClick={triggerGlobalSearch}
              className="w-full max-w-xl flex items-center justify-between gap-3 px-4 py-3.5 rounded-2xl bg-scroll-800 hover:bg-scroll-700 border border-gold-300/25 hover:border-gold-300/55 shadow-md transition-all text-left group"
            >
              <span className="flex items-center gap-3 text-xs sm:text-sm text-parchment-muted group-hover:text-parchment truncate">
                <Search size={17} className="text-gold-300 shrink-0" />
                <span className="truncate">
                  Cari karakter, senjata, artefak, atau istilah lore...
                </span>
              </span>
              <kbd className="hidden sm:inline-block shrink-0 text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-celestia-950 text-gold-300 border border-gold-300/20">
                Ctrl + K
              </kbd>
            </button>

            {/* Primary CTA Buttons */}
            <div className="flex flex-col xs:flex-row flex-wrap items-stretch xs:items-center gap-3 pt-1">
              <Link
                href="/database"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-celestia-950 font-extrabold text-sm shadow-lg shadow-gold-400/20 transition-all"
              >
                <Database size={16} />
                <span>Buka Database</span>
                <ArrowRight size={15} />
              </Link>

              <Link
                href="/katalog"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-scroll-800 hover:bg-scroll-700 text-parchment border border-gold-300/25 font-bold text-sm transition-all"
              >
                <BookOpen size={16} className="text-gold-300" />
                <span>Katalog Cerita &amp; Audio</span>
              </Link>
            </div>

            {/* Compact Live Metrics */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 pt-2 max-w-xl">
              {[
                { num: "126", label: "Karakter" },
                { num: "256", label: "Senjata" },
                { num: "63", label: "Set Artefak" },
                { num: "62", label: "Boss" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-2.5 sm:p-3 rounded-xl bg-scroll-800/80 border border-gold-300/15 text-center"
                >
                  <p className="text-base sm:text-xl font-extrabold text-gold-300 leading-none">
                    {stat.num}
                  </p>
                  <p className="text-[10px] sm:text-xs text-parchment-muted font-medium mt-1">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right Column: Framed Cinematic Video Showcase Card ── */}
          <div className="lg:col-span-6 space-y-3">
            <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-gold-300/30 bg-[#070E1A] shadow-2xl aspect-[16/10]">
              {/* Top Progress Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-black/50 z-30">
                <div
                  className="h-full bg-gradient-to-r from-gold-400 to-gold-200 transition-all ease-linear"
                  style={{ width: `${progress}%` }}
                />
              </div>

              {/* Video */}
              <video
                ref={videoRef}
                src={scene.videoSrc}
                poster={scene.poster}
                autoPlay
                loop
                muted={isMuted}
                playsInline
                className="w-full h-full object-cover object-center"
              />

              {/* Dark Gradient Overlay inside Video Card (always dark regardless of light/dark page theme) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050A14] via-[#050A14]/35 to-black/35 pointer-events-none" />

              {/* Top Controls inside Video Frame */}
              <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md border border-white/15 text-[11px] font-bold text-teal-200">
                  <Film size={12} />
                  <span>{scene.tag}</span>
                </span>

                <div className="flex items-center gap-1 bg-black/65 backdrop-blur-md p-1 rounded-full border border-white/15">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="p-1.5 rounded-full text-white hover:bg-white/15 transition-colors"
                    title={isPlaying ? "Jeda Video" : "Putar Video"}
                    aria-label={isPlaying ? "Jeda Video" : "Putar Video"}
                  >
                    {isPlaying ? <Pause size={13} /> : <Play size={13} />}
                  </button>
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="p-1.5 rounded-full text-white hover:bg-white/15 transition-colors"
                    title={isMuted ? "Nyalakan Suara" : "Bisukan"}
                    aria-label={isMuted ? "Nyalakan Suara" : "Bisukan"}
                  >
                    {isMuted ? (
                      <VolumeX size={13} className="text-slate-300" />
                    ) : (
                      <Volume2 size={13} className="text-emerald-300" />
                    )}
                  </button>
                </div>
              </div>

              {/* Bottom Caption inside Video Frame */}
              <div className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-6">
                <h2 className="text-base sm:text-xl font-extrabold text-white leading-snug mb-1 drop-shadow">
                  {scene.title}
                </h2>
                <p className="text-xs text-slate-200/90 line-clamp-2 leading-relaxed">
                  {scene.subtitle}
                </p>
              </div>
            </div>

            {/* Scene Selector Pills Below Video Frame */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {SCENES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setCurrentSceneIdx(idx);
                    setProgress(0);
                  }}
                  className={`px-3 py-2 rounded-xl text-left border transition-all ${
                    currentSceneIdx === idx
                      ? "bg-gold-400/15 border-gold-300/50 text-gold-300 font-bold shadow-sm"
                      : "bg-scroll-800 hover:bg-scroll-700 border-gold-300/15 text-parchment-dim"
                  }`}
                >
                  <span className="block text-[10px] uppercase tracking-wider opacity-75">
                    Scene 0{idx + 1}
                  </span>
                  <span className="block text-xs font-bold truncate text-parchment">
                    {s.shortName}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
