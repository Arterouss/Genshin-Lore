"use client";

import { useState, useRef, useEffect } from "react";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Film,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

interface Scene {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  poster: string;
  region: string;
}

const SCENES: Scene[] = [
  {
    id: "scene-1",
    tag: "Natlan & Fontaine",
    region: "Perang & Keadilan",
    title: "Saksikan Kobaran Api Suci & Rahasia Air Primordial",
    subtitle:
      "Dari arena pertarungan suci pahlawan Natlan hingga misteri nubuatan kuno pengadilan Fontaine, takdir Sang Pengelana terus terukir di bawah langit berbintang.",
    videoSrc: "/media/teyvat-scene-1.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-2",
    tag: "Liyue & Mondstadt",
    region: "Kontrak & Kebebasan",
    title: "Lentera Emas Pelabuhan Liyue & Angin Kebebasan",
    subtitle:
      "Ribuan lentera mengapung menghiasi malam Lantern Rite Liyue, sementara semilir angin Anemo Barbatos membimbing jiwa-jiwa pengembara menuju kebebasan sejati.",
    videoSrc: "/media/teyvat-scene-2.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-3",
    tag: "Inazuma & Sumeru",
    region: "Keabadian & Kebijaksanaan",
    title: "Kilatan Petir Keabadian & Rahasia Pohon Irminsul",
    subtitle:
      "Menembus badai petir Tenshukaku Inazuma dan menjelajahi kedalaman gurun pasir King Deshret di Sumeru demi menyingkap tabir kebenaran tentang 'Langit Palsu'.",
    videoSrc: "/media/teyvat-scene-3.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
  {
    id: "scene-4",
    tag: "Celestia & Pengelana",
    region: "Takdir Dunia",
    title: "Membuka Gerbang Takdir & Misteri Benua Teyvat",
    subtitle:
      "Dua pengelana melintasi lautan bintang dan terdampar di dunia Teyvat. Bersama Paimon, mulailah pengembaraan mencari saudara kembar yang hilang.",
    videoSrc: "/media/teyvat-hero.webm",
    poster: "/media/teyvat-hero-poster.webp",
  },
];

const AUTO_ROTATE_MS = 6000;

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
    const intervalTime = 60;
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

  const prevScene = () => {
    setProgress(0);
    setCurrentSceneIdx((prev) => (prev - 1 + SCENES.length) % SCENES.length);
  };

  const nextScene = () => {
    setProgress(0);
    setCurrentSceneIdx((prev) => (prev + 1) % SCENES.length);
  };

  const scrollToContent = () => {
    const el = document.getElementById("arsip-konten");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="relative w-full min-h-[68vh] sm:min-h-[80vh] lg:min-h-[88vh] flex flex-col justify-between overflow-hidden border-b border-gold-300/20 bg-celestia-950">
      {/* ── Auto-Slide Gold Progress Bar ── */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-celestia-900/70 z-30 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold-500 via-gold-300 to-amber-200 transition-all ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ── Background Video Container ── */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <video
          ref={videoRef}
          src={scene.videoSrc}
          poster={scene.poster}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover object-center filter brightness-75 contrast-[1.05] transition-opacity duration-700"
        />

        {/* High-Contrast Vignette Overlay so text is ALWAYS sharp & readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-celestia-950 via-celestia-950/55 to-celestia-950/65 pointer-events-none" />
      </div>

      {/* ── Top Header Strip / Scene Badge ── */}
      <div className="relative z-20 px-4 sm:px-8 pt-4 sm:pt-6 flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-celestia-950/85 backdrop-blur-md border border-gold-300/30 text-gold-200 text-xs font-semibold shadow-lg max-w-full">
          <Film size={13} className="text-gold-300 shrink-0" />
          <span className="tracking-wider uppercase text-[10px] sm:text-[11px] font-bold truncate">
            {scene.tag}
          </span>
          <span className="text-parchment-muted hidden sm:inline">•</span>
          <span className="text-parchment-dim text-[11px] hidden sm:inline">{scene.region}</span>
        </div>

        {/* Controls: Play & Sound Toggle */}
        <div className="flex items-center gap-1 bg-celestia-950/85 backdrop-blur-md p-1 rounded-full border border-gold-300/25 shadow-lg">
          <button
            onClick={togglePlay}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-full hover:bg-celestia-800 text-parchment hover:text-gold-200 text-xs font-semibold transition-colors"
            title={isPlaying ? "Jeda Video" : "Putar Video"}
            aria-label={isPlaying ? "Jeda Video" : "Putar Video"}
          >
            {isPlaying ? (
              <>
                <Pause size={13} className="text-gold-300" />
                <span className="hidden sm:inline">Jeda</span>
              </>
            ) : (
              <>
                <Play size={13} className="text-gold-300 fill-gold-300" />
                <span className="hidden sm:inline">Putar</span>
              </>
            )}
          </button>

          <button
            onClick={toggleMute}
            className="p-1.5 rounded-full hover:bg-celestia-800 text-parchment hover:text-gold-200 transition-colors"
            title={isMuted ? "Buka Suara" : "Bisukan"}
            aria-label={isMuted ? "Buka Suara" : "Bisukan"}
          >
            {isMuted ? (
              <VolumeX size={15} className="text-parchment-dim" />
            ) : (
              <Volume2 size={15} className="text-emerald-300" />
            )}
          </button>
        </div>
      </div>

      {/* ── Desktop Floating Arrows (hidden on narrow mobile to prevent text overlap) ── */}
      <button
        onClick={prevScene}
        className="hidden md:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-celestia-950/75 hover:bg-celestia-800 text-parchment hover:text-gold-300 border border-gold-300/25 backdrop-blur-md transition-all shadow-xl"
        aria-label="Scene Sebelumnya"
        title="Scene Sebelumnya"
      >
        <ChevronLeft size={22} />
      </button>

      <button
        onClick={nextScene}
        className="hidden md:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-celestia-950/75 hover:bg-celestia-800 text-parchment hover:text-gold-300 border border-gold-300/25 backdrop-blur-md transition-all shadow-xl"
        aria-label="Scene Berikutnya"
        title="Scene Berikutnya"
      >
        <ChevronRight size={22} />
      </button>

      {/* ── Bottom Content: Clear High-Contrast Title, Subtitle, Controls ── */}
      <div className="relative z-20 px-4 sm:px-10 pb-6 sm:pb-10 pt-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        <div className="flex items-center justify-center gap-2 mb-2.5">
          <div className="gold-divider w-8 sm:w-12" />
          <span className="text-gold-200 text-[10px] sm:text-xs tracking-[0.22em] sm:tracking-[0.28em] uppercase font-bold flex items-center gap-1.5">
            <Sparkles size={12} className="text-gold-300" />
            Benua Teyvat Terbuka
          </span>
          <div className="gold-divider w-8 sm:w-12" />
        </div>

        <h2
          className="text-2xl sm:text-4xl lg:text-5xl font-black text-gold-100 mb-3 leading-snug drop-shadow-[0_2px_16px_rgba(0,0,0,0.85)]"
          style={{ fontFamily: "Cinzel, Georgia, serif" }}
        >
          {scene.title}
        </h2>

        <p className="text-parchment text-xs sm:text-base max-w-2xl mx-auto leading-relaxed mb-5 drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)]">
          {scene.subtitle}
        </p>

        {/* Scene Switcher Bar (Mobile & Desktop accessible) */}
        <div className="flex items-center gap-2 mb-5 bg-celestia-950/85 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-300/25 shadow-lg">
          <button
            onClick={prevScene}
            className="md:hidden p-1 text-parchment-dim hover:text-gold-200"
            aria-label="Scene Sebelumnya"
          >
            <ChevronLeft size={15} />
          </button>

          <div className="flex items-center gap-2 px-1">
            {SCENES.map((s, idx) => (
              <button
                key={s.id}
                onClick={() => setCurrentSceneIdx(idx)}
                className={`transition-all rounded-full ${
                  currentSceneIdx === idx
                    ? "w-7 h-2 bg-gradient-to-r from-gold-400 to-gold-200"
                    : "w-2 h-2 bg-celestia-600 hover:bg-gold-300/70"
                }`}
                title={`Pindah ke Scene ${idx + 1}: ${s.region}`}
                aria-label={`Scene ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={nextScene}
            className="md:hidden p-1 text-parchment-dim hover:text-gold-200"
            aria-label="Scene Berikutnya"
          >
            <ChevronRight size={15} />
          </button>
        </div>

        {/* Scroll Down Prompt */}
        <button
          onClick={scrollToContent}
          className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-celestia-900/90 hover:bg-celestia-800 border border-gold-300/35 text-gold-200 text-xs font-bold transition-all shadow-lg"
        >
          <span>Jelajahi Arsip di Bawah</span>
          <ChevronDown size={15} className="group-hover:translate-y-0.5 transition-transform" />
        </button>
      </div>
    </div>
  );
}
