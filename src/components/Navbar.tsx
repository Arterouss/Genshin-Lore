"use client";

import Link from "next/link";
import {
  Sparkles,
  Menu,
  X,
  PlusCircle,
  Heart,
  Home,
  Database,
  BookOpen,
  Users,
  Info,
  ChevronDown,
  Shield,
  Compass,
  Scroll,
  Headphones,
  UserCheck,
  ExternalLink,
  Search,
  Bookmark,
  Clock,
  BookMarked,
  Skull,
  Crown,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import GlobalSearchModal from "./GlobalSearchModal";
import { getBookmarks } from "@/lib/reader-prefs";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [storyDropdownOpen, setStoryDropdownOpen] = useState(false);
  const [charDropdownOpen, setCharDropdownOpen] = useState(false);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchModalMode, setSearchModalMode] = useState<"search" | "bookmarks">("search");
  const [bookmarkCount, setBookmarkCount] = useState(0);
  
  const storyDropdownRef = useRef<HTMLDivElement>(null);
  const charDropdownRef = useRef<HTMLDivElement>(null);

  // Tautan donasi resmi
  const donationUrl = process.env.NEXT_PUBLIC_DONATION_URL?.trim() || "https://sociabuzz.com/yulverynth76";

  const handleDonateClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setShowDonateModal(true);
  };

  // Tutup dropdown ketika klik di luar
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        storyDropdownRef.current &&
        !storyDropdownRef.current.contains(event.target as Node)
      ) {
        setStoryDropdownOpen(false);
      }
      if (
        charDropdownRef.current &&
        !charDropdownRef.current.contains(event.target as Node)
      ) {
        setCharDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Global shortcut Ctrl+K / Cmd+K + sync bookmark count
  useEffect(() => {
    const syncBookmarks = () => setBookmarkCount(getBookmarks().length);
    syncBookmarks();
    window.addEventListener("teyvat-prefs-updated", syncBookmarks);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchModalMode("search");
        setSearchModalOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("teyvat-prefs-updated", syncBookmarks);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-gold-300/15 bg-celestia-900/95 backdrop-blur-lg shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
          {/* ── Brand Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="relative w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400/20 to-gold-600/10 border border-gold-300/30 flex items-center justify-center group-hover:border-gold-300 transition-colors shadow-sm">
              <Sparkles className="text-gold-300 group-hover:text-gold-200 transition-colors group-hover:rotate-12" size={18} />
            </div>
            <div className="flex flex-col">
              <span
                className="font-display font-black text-lg tracking-wider text-transparent bg-clip-text glow-gold-text"
                style={{
                  fontFamily: "Cinzel, Georgia, serif",
                  backgroundImage: "linear-gradient(135deg, #FFF1CE 0%, #E5BA69 50%, #C48E2E 100%)",
                }}
              >
                Teyvat Lore
              </span>
              <span className="text-[10px] tracking-widest uppercase text-parchment-muted -mt-1 font-semibold hidden sm:inline">
                Grand Archive
              </span>
            </div>
          </Link>

          {/* ── Desktop Modern Navigation (Pemisahan Jelas Cerita vs Karakter) ── */}
          <nav className="hidden lg:flex items-center gap-1.5 bg-celestia-950/60 p-1.5 rounded-full border border-gold-300/15 shadow-inner">
            {/* 1. Beranda */}
            <Link
              href="/"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-parchment-dim hover:text-gold-200 hover:bg-celestia-800/80 transition-all text-xs font-semibold tracking-wide"
            >
              <Home size={14} className="text-gold-300/80" />
              <span>Beranda</span>
            </Link>

            {/* 2. Dropdown Cerita & Quest (Murni Alur Cerita & Quest Dunia) */}
            <div className="relative" ref={storyDropdownRef}>
              <button
                onClick={() => {
                  setStoryDropdownOpen(!storyDropdownOpen);
                  setCharDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-parchment-dim hover:text-gold-200 hover:bg-celestia-800/80 transition-all text-xs font-semibold tracking-wide group"
              >
                <BookOpen size={14} className="text-gold-300/80 group-hover:scale-110 transition-transform" />
                <span>Cerita &amp; Quest</span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    storyDropdownOpen ? "rotate-180 text-gold-300" : ""
                  }`}
                />
              </button>

              {storyDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-celestia-900 border border-gold-300/25 rounded-2xl shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-xl">
                  <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-gold-300 font-bold border-b border-gold-300/10 mb-1 flex items-center justify-between">
                    <span>Arsip Alur Cerita Teyvat</span>
                    <Scroll size={12} />
                  </div>

                  <Link
                    href="/katalog"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-gold-300 bg-gold-400/10 hover:bg-gold-400/20 transition-colors mb-1"
                  >
                    <BookOpen size={14} className="text-gold-300" />
                    <div>
                      <p className="font-bold text-gold-200">Semua Cerita &amp; Quest</p>
                      <p className="text-[10px] text-parchment-muted">Katalog lengkap babak cerita</p>
                    </div>
                  </Link>

                  <Link
                    href="/kategori/archon-quest"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Scroll size={14} className="text-cyan-300" />
                    <div>
                      <p className="font-semibold text-parchment">Archon Quest</p>
                      <p className="text-[10px] text-parchment-muted">Kisah 7 Bangsa &amp; Pengelana</p>
                    </div>
                  </Link>

                  <Link
                    href="/kategori/story-quest"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Shield size={14} className="text-emerald-300" />
                    <div>
                      <p className="font-semibold text-parchment">Story Quest</p>
                      <p className="text-[10px] text-parchment-muted">Babak Petualangan Legenda</p>
                    </div>
                  </Link>

                  <Link
                    href="/kategori/world-lore"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Compass size={14} className="text-purple-300" />
                    <div>
                      <p className="font-semibold text-parchment">World Lore</p>
                      <p className="text-[10px] text-parchment-muted">Khaenri&apos;ah &amp; Sejarah Kuno</p>
                    </div>
                  </Link>

                  <div className="my-1.5 border-t border-gold-300/10" />

                  <Link
                    href="/timeline"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Clock size={14} className="text-amber-300" />
                    <div>
                      <p className="font-semibold text-parchment">Timeline Sejarah Teyvat</p>
                      <p className="text-[10px] text-parchment-muted">Urutan Era Purba s.d. Snezhnaya</p>
                    </div>
                  </Link>

                  <Link
                    href="/glosarium"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <BookMarked size={14} className="text-sky-300" />
                    <div>
                      <p className="font-semibold text-parchment">Faksi &amp; Glosarium</p>
                      <p className="text-[10px] text-parchment-muted">Fatui, Hexenzirkel &amp; Istilah</p>
                    </div>
                  </Link>

                  <Link
                    href="/perpustakaan"
                    onClick={() => setStoryDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Skull size={14} className="text-rose-300" />
                    <div>
                      <p className="font-semibold text-parchment">Perpustakaan &amp; Boss</p>
                      <p className="text-[10px] text-parchment-muted">Kitab Terlarang &amp; 62 Boss</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* 3. Dropdown Karakter & Database (Pusat Khusus Karakter) */}
            <div className="relative" ref={charDropdownRef}>
              <button
                onClick={() => {
                  setCharDropdownOpen(!charDropdownOpen);
                  setStoryDropdownOpen(false);
                }}
                className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-parchment-dim hover:text-gold-200 hover:bg-celestia-800/80 transition-all text-xs font-semibold tracking-wide group"
              >
                <Database size={14} className="text-anemo group-hover:scale-110 transition-transform" />
                <span>Karakter &amp; Data</span>
                <span className="px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-gold-400/20 text-gold-300 border border-gold-400/40">
                  126
                </span>
                <ChevronDown
                  size={12}
                  className={`transition-transform duration-200 ${
                    charDropdownOpen ? "rotate-180 text-gold-300" : ""
                  }`}
                />
              </button>

              {charDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-celestia-900 border border-gold-300/25 rounded-2xl shadow-2xl p-2 z-50 animate-fade-in backdrop-blur-xl">
                  <div className="px-3 py-1.5 text-[10px] uppercase tracking-wider text-gold-300 font-bold border-b border-gold-300/10 mb-1 flex items-center justify-between">
                    <span>Ensiklopedia Karakter</span>
                    <Sparkles size={12} />
                  </div>

                  <Link
                    href="/database"
                    onClick={() => setCharDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Database size={14} className="text-anemo" />
                    <div>
                      <p className="font-semibold text-parchment">Database Ensiklopedia</p>
                      <p className="text-[10px] text-parchment-muted">126 Karakter, 256 Senjata &amp; Item</p>
                    </div>
                  </Link>

                  <Link
                    href="/database?tab=artifacts"
                    onClick={() => setCharDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Crown size={14} className="text-amber-300" />
                    <div>
                      <p className="font-semibold text-parchment">Set Artefak &amp; Lore 5 Bagian</p>
                      <p className="text-[10px] text-parchment-muted">63 Set Artefak Lengkap</p>
                    </div>
                  </Link>

                  <Link
                    href="/kategori/character-backstory"
                    onClick={() => setCharDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <UserCheck size={14} className="text-gold-300" />
                    <div>
                      <p className="font-semibold text-parchment">Biografi &amp; Backstory</p>
                      <p className="text-[10px] text-parchment-muted">Kisah profil Character Story 1–5</p>
                    </div>
                  </Link>

                  <Link
                    href="/kategori/character-backstory"
                    onClick={() => setCharDropdownOpen(false)}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-parchment-dim hover:text-gold-200 hover:bg-celestia-800 transition-colors"
                  >
                    <Headphones size={14} className="text-emerald-300" />
                    <div>
                      <p className="font-semibold text-parchment">Audio Suara Jepang (JP)</p>
                      <p className="text-[10px] text-parchment-muted">Rekaman suara resmi Seiyuu</p>
                    </div>
                  </Link>
                </div>
              )}
            </div>

            {/* 4. Komunitas */}
            <Link
              href="/community"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-parchment-dim hover:text-gold-200 hover:bg-celestia-800/80 transition-all text-xs font-semibold tracking-wide"
            >
              <Users size={14} className="text-gold-300/80" />
              <span>Komunitas</span>
            </Link>

            {/* 5. Tentang */}
            <Link
              href="/tentang"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-parchment-dim hover:text-gold-200 hover:bg-celestia-800/80 transition-all text-xs font-semibold tracking-wide"
            >
              <Info size={14} className="text-gold-300/80" />
              <span>Tentang</span>
            </Link>
          </nav>

          {/* ── Desktop Actions: Global Search, Bookmarks, Donate & Buat Lore ── */}
          <div className="hidden lg:flex items-center gap-2">
            <button
              onClick={() => {
                setSearchModalMode("search");
                setSearchModalOpen(true);
              }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-celestia-950/90 hover:bg-celestia-800 border border-gold-300/20 hover:border-gold-300/45 text-parchment-dim hover:text-gold-200 text-xs transition-all"
              title="Pencarian Global Teyvat (Ctrl+K)"
            >
              <Search size={13} className="text-gold-300" />
              <span className="hidden xl:inline">Cari...</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-celestia-800 text-gold-300/90 border border-gold-300/20">
                Ctrl K
              </kbd>
            </button>

            <button
              onClick={() => {
                setSearchModalMode("bookmarks");
                setSearchModalOpen(true);
              }}
              className="relative p-2 rounded-full bg-celestia-950/80 hover:bg-celestia-800 border border-gold-300/15 hover:border-gold-300/40 text-parchment-dim hover:text-gold-300 transition-all"
              title="Daftar Bacaan Tersimpan & Lanjut Baca"
            >
              <Bookmark size={14} />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-gold-400 text-celestia-950 text-[9px] font-black flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </button>

            <button
              onClick={handleDonateClick}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 hover:text-rose-200 text-xs font-semibold transition-all hover:scale-105 active:scale-95 shadow-sm"
              title="Dukung pemeliharaan website Teyvat Lore"
            >
              <Heart size={14} className="text-rose-400 fill-rose-400/30" />
              <span>Donasi</span>
            </button>

            <Link
              href="/buat-lore"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-celestia-950 font-bold text-xs transition-all hover:scale-105 active:scale-95 shadow-md shadow-gold-400/20"
            >
              <PlusCircle size={14} />
              <span>+ Buat Lore</span>
            </Link>
          </div>

          {/* ── Mobile Action & Hamburger Buttons ── */}
          <div className="flex lg:hidden items-center gap-1">
            <button
              onClick={() => {
                setSearchModalMode("search");
                setSearchModalOpen(true);
              }}
              className="p-2 text-gold-300 hover:bg-celestia-800 rounded-lg transition-colors"
              aria-label="Pencarian Global"
              title="Pencarian Global"
            >
              <Search size={19} />
            </button>
            <button
              onClick={() => {
                setSearchModalMode("bookmarks");
                setSearchModalOpen(true);
              }}
              className="relative p-2 text-parchment-dim hover:text-gold-300 hover:bg-celestia-800 rounded-lg transition-colors"
              aria-label="Bookmark & Lanjut Baca"
              title="Daftar Bacaan Tersimpan"
            >
              <Bookmark size={18} />
              {bookmarkCount > 0 && (
                <span className="absolute top-1 right-1 min-w-3.5 h-3.5 px-1 rounded-full bg-gold-400 text-celestia-950 text-[9px] font-black flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setOpen(!open)}
              className="p-2 text-parchment-dim hover:text-gold-300 rounded-lg hover:bg-celestia-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* ── Mobile Drawer (Scrollable & Terpisah Rapi: Cerita vs Karakter) ── */}
        {open && (
          <div className="lg:hidden max-h-[calc(100vh-4rem)] overflow-y-auto overscroll-contain border-t border-gold-300/20 bg-celestia-900/98 px-4 pt-4 pb-8 space-y-3.5 animate-fade-in shadow-2xl backdrop-blur-xl">
            {/* Beranda */}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-celestia-950 border border-gold-300/10 text-xs font-semibold text-parchment hover:text-gold-200"
            >
              <Home size={16} className="text-gold-300" />
              <span>Beranda</span>
            </Link>

            {/* Block 1: Cerita & Quest */}
            <div className="p-3 bg-celestia-950/70 border border-gold-300/15 rounded-xl space-y-2">
              <div className="flex items-center justify-between pb-1 border-b border-gold-300/10">
                <p className="text-[10px] uppercase font-bold text-gold-300 tracking-wider flex items-center gap-1.5">
                  <Scroll size={13} />
                  Alur Cerita &amp; Quest
                </p>
                <Link
                  href="/katalog"
                  onClick={() => setOpen(false)}
                  className="text-[10px] text-gold-300 hover:underline font-bold"
                >
                  Buka Katalog →
                </Link>
              </div>

              <Link
                href="/kategori/archon-quest"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <Scroll size={14} className="text-cyan-300" />
                <span>Archon Quest (7 Bangsa)</span>
              </Link>
              <Link
                href="/kategori/story-quest"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <Shield size={14} className="text-emerald-300" />
                <span>Story Quest Karakter</span>
              </Link>
              <Link
                href="/kategori/world-lore"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <Compass size={14} className="text-purple-300" />
                <span>World Lore &amp; Rahasia Dunia</span>
              </Link>
              <Link
                href="/timeline"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <Clock size={14} className="text-amber-300" />
                <span>Timeline Sejarah Teyvat</span>
              </Link>
              <Link
                href="/glosarium"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <BookMarked size={14} className="text-sky-300" />
                <span>Faksi &amp; Glosarium Istilah</span>
              </Link>
              <Link
                href="/perpustakaan"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <Skull size={14} className="text-rose-300" />
                <span>Perpustakaan Kitab &amp; 62 Boss</span>
              </Link>
            </div>

            {/* Block 2: Karakter & Database */}
            <div className="p-3 bg-celestia-950/70 border border-gold-300/15 rounded-xl space-y-2">
              <div className="flex items-center justify-between pb-1 border-b border-gold-300/10">
                <p className="text-[10px] uppercase font-bold text-gold-300 tracking-wider flex items-center gap-1.5">
                  <Database size={13} />
                  Karakter &amp; Database
                </p>
                <span className="text-[9px] font-bold text-gold-300 px-1.5 py-0.2 rounded-full bg-gold-400/20 border border-gold-400/40">
                  126 Char
                </span>
              </div>

              <Link
                href="/database"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <div className="flex items-center gap-2">
                  <Database size={14} className="text-anemo" />
                  <span>Database Karakter, Senjata &amp; Item</span>
                </div>
                <span>→</span>
              </Link>
              <Link
                href="/database?tab=artifacts"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <div className="flex items-center gap-2">
                  <Crown size={14} className="text-amber-300" />
                  <span>63 Set Artefak &amp; Lore 5 Bagian</span>
                </div>
                <span>→</span>
              </Link>
              <Link
                href="/kategori/character-backstory"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <div className="flex items-center gap-2">
                  <UserCheck size={14} className="text-gold-300" />
                  <span>Biografi &amp; Kisah Masa Lalu</span>
                </div>
                <span>→</span>
              </Link>
              <Link
                href="/kategori/character-backstory"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between text-xs text-parchment-dim hover:text-gold-200 py-1"
              >
                <div className="flex items-center gap-2">
                  <Headphones size={14} className="text-emerald-300" />
                  <span>Audio Suara Karakter (JP)</span>
                </div>
                <span>→</span>
              </Link>
            </div>

            {/* Komunitas & Tentang */}
            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/community"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-celestia-950 border border-gold-300/10 text-xs font-semibold text-parchment-dim hover:text-gold-200"
              >
                <Users size={14} className="text-gold-300" />
                <span>Komunitas</span>
              </Link>
              <Link
                href="/tentang"
                onClick={() => setOpen(false)}
                className="flex items-center gap-2 p-2.5 rounded-xl bg-celestia-950 border border-gold-300/10 text-xs font-semibold text-parchment-dim hover:text-gold-200"
              >
                <Info size={14} className="text-gold-300" />
                <span>Tentang Web</span>
              </Link>
            </div>

            {/* Actions: Donasi & Buat Lore */}
            <div className="pt-3 border-t border-gold-300/10 flex flex-col gap-2">
              <button
                onClick={(e) => {
                  setOpen(false);
                  handleDonateClick(e);
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 font-bold text-xs transition-all shadow-sm"
              >
                <Heart size={15} className="text-rose-400 fill-rose-400/30" />
                <span>☕ Donasi / Dukung Server</span>
              </button>

              <Link
                href="/buat-lore"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 text-celestia-950 font-bold text-xs shadow-md shadow-gold-400/20"
              >
                <PlusCircle size={15} />
                <span>+ Buat Postingan Lore Baru</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Modal Donasi Resmi */}
      {showDonateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in">
          <div className="bg-celestia-900 border border-gold-300/35 rounded-2xl max-w-md w-full p-6 sm:p-7 text-center shadow-2xl relative">
            <button
              onClick={() => setShowDonateModal(false)}
              className="absolute top-4 right-4 text-parchment-muted hover:text-parchment p-1 rounded-lg hover:bg-celestia-800 transition-colors"
            >
              <X size={20} />
            </button>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-300 shadow-inner">
              <Heart size={32} className="fill-rose-400" />
            </div>
            <h3
              className="text-2xl font-bold text-gold-200 mb-2"
              style={{ fontFamily: "Cinzel, Georgia, serif" }}
            >
              Dukung Teyvat Lore
            </h3>
            <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed mb-5">
              Teyvat Lore adalah proyek arsip komunitas gratis tanpa iklan. Dukungan Anda membantu kami membiayai server, CDN, dan riset naskah lore Genshin Impact dalam bahasa Indonesia.
            </p>

            <div className="p-4 rounded-xl bg-celestia-950 border border-gold-300/25 mb-6 text-left space-y-2">
              <p className="text-xs uppercase font-bold text-gold-300 tracking-wider flex items-center gap-1.5">
                <Sparkles size={13} />
                Tautan Donasi Resmi:
              </p>
              <a
                href={donationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm text-gold-200 hover:text-gold-100 font-mono font-semibold break-all hover:underline flex items-center justify-between gap-2 p-2.5 rounded-lg bg-gold-400/10 border border-gold-400/25 transition-colors"
              >
                <span>{donationUrl}</span>
                <ExternalLink size={14} className="shrink-0 text-gold-300" />
              </a>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={donationUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowDonateModal(false)}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-gradient-to-r from-rose-500 via-rose-400 to-rose-500 hover:from-rose-400 hover:to-rose-300 text-celestia-950 font-bold text-sm transition-all shadow-lg shadow-rose-500/20 hover:scale-[1.02] active:scale-95"
              >
                <Heart size={16} className="fill-celestia-950" />
                <span>☕ Lanjutkan ke SociaBuzz</span>
                <ExternalLink size={15} />
              </a>

              <button
                onClick={() => setShowDonateModal(false)}
                className="w-full py-2 rounded-xl bg-celestia-800 hover:bg-celestia-750 text-parchment-dim hover:text-parchment text-xs font-semibold transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Global Search & Bookmarks Modal (Ctrl+K) */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        initialMode={searchModalMode}
      />
    </>
  );
}
