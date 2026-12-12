"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  ChevronRight,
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
  Palette,
  Sun,
  Moon,
  Swords,
  Utensils,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import GlobalSearchModal from "./GlobalSearchModal";
import { getBookmarks } from "@/lib/reader-prefs";
import {
  THEME_OPTIONS,
  getSavedTheme,
  applyTheme,
  type AppTheme,
} from "@/lib/theme";

export default function Navbar() {
  const pathname = usePathname() || "/";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<"lore" | "data" | "theme" | null>(null);
  const [showDonateModal, setShowDonateModal] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchModalMode, setSearchModalMode] = useState<"search" | "bookmarks">("search");
  const [bookmarkCount, setBookmarkCount] = useState(0);
  const [theme, setTheme] = useState<AppTheme>("irminsul");

  const navContainerRef = useRef<HTMLDivElement>(null);

  const donationUrl =
    process.env.NEXT_PUBLIC_DONATION_URL?.trim() || "https://sociabuzz.com/yulverynth76";

  // Close mobile drawer & dropdowns automatically on route change
  useEffect(() => {
    setMobileOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Lock body scroll when mobile slide-over drawer is open
  useEffect(() => {
    if (typeof document === "undefined") return;
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Close desktop dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(event.target as Node)
      ) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Load saved theme, bookmarks, and bind Ctrl+K / Escape
  useEffect(() => {
    const initial = getSavedTheme();
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const syncBookmarks = () => setBookmarkCount(getBookmarks().length);
    syncBookmarks();

    const syncTheme = (e: Event) => {
      const detail = (e as CustomEvent<AppTheme>).detail;
      if (detail) setTheme(detail);
    };

    const openGlobalSearch = () => {
      setSearchModalMode("search");
      setSearchModalOpen(true);
    };

    window.addEventListener("teyvat-prefs-updated", syncBookmarks);
    window.addEventListener("teyvat-theme-change", syncTheme);
    window.addEventListener("teyvat-open-search", openGlobalSearch);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setMobileOpen(false);
        setSearchModalMode("search");
        setSearchModalOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setActiveDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("teyvat-prefs-updated", syncBookmarks);
      window.removeEventListener("teyvat-theme-change", syncTheme);
      window.removeEventListener("teyvat-open-search", openGlobalSearch);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleSelectTheme = (nextTheme: AppTheme) => {
    setTheme(nextTheme);
    applyTheme(nextTheme);
    setActiveDropdown(null);
  };

  const isLoreSection =
    pathname.startsWith("/katalog") ||
    pathname.startsWith("/lore") ||
    pathname.startsWith("/kategori/archon-quest") ||
    pathname.startsWith("/kategori/story-quest") ||
    pathname.startsWith("/kategori/world-lore") ||
    pathname.startsWith("/glosarium") ||
    pathname.startsWith("/perpustakaan");

  const isDataSection =
    pathname.startsWith("/database") ||
    pathname.startsWith("/kategori/character-backstory");

  return (
    <>
      <header
        ref={navContainerRef}
        className="sticky top-0 z-40 border-b border-gold-300/20 bg-celestia-900/90 backdrop-blur-xl shadow-sm transition-colors"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16 sm:h-[68px] gap-3">
          {/* ── Brand Logo ── */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-celestia-950 shadow-md shadow-gold-400/20 group-hover:scale-105 transition-transform">
              <Sparkles size={18} className="stroke-[2.4]" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-base sm:text-lg tracking-tight text-parchment group-hover:text-gold-300 transition-colors leading-none">
                Teyvat Lore
              </span>
              <span className="text-[10px] tracking-wider uppercase text-gold-300 font-bold mt-0.5">
                Irminsul Archive
              </span>
            </div>
          </Link>

          {/* ── Desktop Modern Navigation ── */}
          <nav className="hidden lg:flex items-center gap-1">
            {/* 1. Beranda */}
            <Link
              href="/"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                pathname === "/"
                  ? "bg-gold-400/15 text-gold-300 border border-gold-300/35"
                  : "text-parchment-dim hover:text-parchment hover:bg-celestia-800"
              }`}
            >
              <Home size={14} />
              <span>Beranda</span>
            </Link>

            {/* 2. Mega Dropdown: Jelajah Lore & Sejarah */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "lore" ? null : "lore")
                }
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  isLoreSection || activeDropdown === "lore"
                    ? "bg-gold-400/15 text-gold-300 border border-gold-300/35"
                    : "text-parchment-dim hover:text-parchment hover:bg-celestia-800"
                }`}
              >
                <BookOpen size={14} />
                <span>Cerita &amp; Sejarah</span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    activeDropdown === "lore" ? "rotate-180 text-gold-300" : ""
                  }`}
                />
              </button>

              {activeDropdown === "lore" && (
                <div className="absolute top-full left-0 mt-2.5 w-[480px] bg-celestia-850 border border-gold-300/25 rounded-2xl shadow-2xl p-3 z-50 animate-fade-in">
                  <div className="grid grid-cols-2 gap-1.5">
                    <Link
                      href="/katalog"
                      className="col-span-2 flex items-center justify-between p-3 rounded-xl bg-gold-400/12 hover:bg-gold-400/20 border border-gold-300/25 transition-colors mb-1"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-gold-400 text-celestia-950 flex items-center justify-center font-bold">
                          <BookOpen size={17} />
                        </div>
                        <div>
                          <p className="text-xs font-extrabold text-parchment">
                            Katalog Lengkap Cerita &amp; Audio
                          </p>
                          <p className="text-[11px] text-parchment-dim">
                            Semua babak Archon, Story Quest &amp; Narator AI
                          </p>
                        </div>
                      </div>
                      <ChevronRight size={15} className="text-gold-300" />
                    </Link>

                    {[
                      {
                        href: "/kategori/archon-quest",
                        title: "Archon Quest",
                        desc: "Kisah utama 7 Bangsa",
                        icon: <Scroll size={15} className="text-sky-400" />,
                      },
                      {
                        href: "/kategori/story-quest",
                        title: "Story Quest",
                        desc: "Misi legenda karakter",
                        icon: <Shield size={15} className="text-emerald-400" />,
                      },
                      {
                        href: "/kategori/world-lore",
                        title: "World Lore",
                        desc: "Khaenri'ah & Snezhnaya",
                        icon: <Compass size={15} className="text-purple-400" />,
                      },
                      {
                        href: "/timeline",
                        title: "Timeline Sejarah",
                        desc: "Urutan Era Purba - Kini",
                        icon: <Clock size={15} className="text-amber-400" />,
                      },
                      {
                        href: "/glosarium",
                        title: "Faksi & Glosarium",
                        desc: "Fatui, Hexenzirkel, Istilah",
                        icon: <BookMarked size={15} className="text-gold-300" />,
                      },
                      {
                        href: "/perpustakaan",
                        title: "Kitab & 62 Boss",
                        desc: "Buku kuno & Weekly Boss",
                        icon: <Skull size={15} className="text-rose-400" />,
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-celestia-750 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-celestia-950 border border-gold-300/15 flex items-center justify-center shrink-0 mt-0.5">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-parchment truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-parchment-muted truncate">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Mega Dropdown: Database & Karakter */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "data" ? null : "data")
                }
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  isDataSection || activeDropdown === "data"
                    ? "bg-gold-400/15 text-gold-300 border border-gold-300/35"
                    : "text-parchment-dim hover:text-parchment hover:bg-celestia-800"
                }`}
              >
                <Database size={14} />
                <span>Database</span>
                <span className="px-1.5 py-0.2 rounded-md text-[10px] font-extrabold bg-gold-400/20 text-gold-300">
                  1.7K+
                </span>
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${
                    activeDropdown === "data" ? "rotate-180 text-gold-300" : ""
                  }`}
                />
              </button>

              {activeDropdown === "data" && (
                <div className="absolute top-full left-0 mt-2.5 w-[440px] bg-celestia-850 border border-gold-300/25 rounded-2xl shadow-2xl p-3 z-50 animate-fade-in">
                  <div className="grid grid-cols-2 gap-1.5">
                    {[
                      {
                        href: "/database?tab=characters",
                        title: "126 Karakter",
                        desc: "Profil 5★ & 4★ lengkap",
                        icon: <UserCheck size={15} className="text-gold-300" />,
                      },
                      {
                        href: "/database?tab=weapons",
                        title: "256 Senjata",
                        desc: "Statistik & lore senjata",
                        icon: <Swords size={15} className="text-sky-400" />,
                      },
                      {
                        href: "/database?tab=artifacts",
                        title: "63 Set Artefak",
                        desc: "Lore 5 bagian lengkap",
                        icon: <Crown size={15} className="text-amber-400" />,
                      },
                      {
                        href: "/database?tab=foods",
                        title: "409 Kuliner & Bahan",
                        desc: "Resep & batu alam dunia",
                        icon: <Utensils size={15} className="text-emerald-400" />,
                      },
                      {
                        href: "/kategori/character-backstory",
                        title: "Biografi & Suara JP",
                        desc: "Rekaman seiyuu Jepang",
                        icon: <Headphones size={15} className="text-purple-400" />,
                      },
                      {
                        href: "/database?tab=materials",
                        title: "591 Material",
                        desc: "Ascension & item relik",
                        icon: <Sparkles size={15} className="text-rose-400" />,
                      },
                    ].map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-celestia-750 transition-colors"
                      >
                        <div className="w-8 h-8 rounded-lg bg-celestia-950 border border-gold-300/15 flex items-center justify-center shrink-0 mt-0.5">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-parchment truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-parchment-muted truncate">
                            {item.desc}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 4. Timeline Direct Link */}
            <Link
              href="/timeline"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                pathname.startsWith("/timeline")
                  ? "bg-gold-400/15 text-gold-300 border border-gold-300/35"
                  : "text-parchment-dim hover:text-parchment hover:bg-celestia-800"
              }`}
            >
              <Clock size={14} />
              <span>Timeline</span>
            </Link>

            {/* 5. Komunitas */}
            <Link
              href="/community"
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                pathname.startsWith("/community")
                  ? "bg-gold-400/15 text-gold-300 border border-gold-300/35"
                  : "text-parchment-dim hover:text-parchment hover:bg-celestia-800"
              }`}
            >
              <Users size={14} />
              <span>Komunitas</span>
            </Link>
          </nav>

          {/* ── Desktop Right Controls: Search, Theme Switcher, Bookmark, CTA ── */}
          <div className="hidden lg:flex items-center gap-2 shrink-0">
            {/* Search Input Trigger */}
            <button
              type="button"
              onClick={() => {
                setSearchModalMode("search");
                setSearchModalOpen(true);
              }}
              className="flex items-center gap-2.5 pl-3 pr-2 py-1.5 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/25 hover:border-gold-300/50 text-parchment-muted hover:text-parchment text-xs transition-all"
              title="Pencarian Global (Ctrl+K)"
            >
              <Search size={14} className="text-gold-300" />
              <span className="hidden xl:inline pr-2">Cari lore, item...</span>
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-celestia-800 text-gold-300 border border-gold-300/20">
                Ctrl K
              </kbd>
            </button>

            {/* Theme Switcher Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setActiveDropdown(activeDropdown === "theme" ? null : "theme")
                }
                className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/20 hover:border-gold-300/45 text-parchment-dim hover:text-gold-300 text-xs font-semibold transition-all"
                title="Ganti Tema Warna Website"
              >
                {theme === "daylight" ? (
                  <Sun size={14} className="text-gold-300" />
                ) : (
                  <Palette size={14} className="text-gold-300" />
                )}
                <span className="hidden 2xl:inline">
                  {THEME_OPTIONS.find((t) => t.id === theme)?.shortLabel}
                </span>
              </button>

              {activeDropdown === "theme" && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-celestia-850 border border-gold-300/25 rounded-2xl shadow-2xl p-2 z-50 animate-fade-in">
                  <p className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-parchment-muted">
                    Pilih Tema Tampilan
                  </p>
                  {THEME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectTheme(opt.id)}
                      className={`w-full text-left flex items-center gap-2.5 px-2.5 py-2 rounded-xl text-xs transition-colors ${
                        theme === opt.id
                          ? "bg-gold-400/15 text-gold-300 font-bold border border-gold-300/30"
                          : "text-parchment-dim hover:bg-celestia-750 hover:text-parchment"
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full shrink-0 ${opt.swatch}`} />
                      <div className="min-w-0">
                        <p className="truncate">{opt.label}</p>
                        <p className="text-[10px] text-parchment-muted font-normal truncate">
                          {opt.desc}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Bookmarks */}
            <button
              type="button"
              onClick={() => {
                setSearchModalMode("bookmarks");
                setSearchModalOpen(true);
              }}
              className="relative p-2 rounded-xl bg-celestia-950 hover:bg-celestia-800 border border-gold-300/20 hover:border-gold-300/45 text-parchment-dim hover:text-gold-300 transition-all"
              title="Bookmark & Riwayat Baca"
            >
              <Bookmark size={15} />
              {bookmarkCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-gold-400 text-celestia-950 text-[9px] font-black flex items-center justify-center">
                  {bookmarkCount}
                </span>
              )}
            </button>

            {/* Donasi */}
            <button
              type="button"
              onClick={() => setShowDonateModal(true)}
              className="p-2 rounded-xl border border-rose-500/35 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-all"
              title="Donasi / Dukung Server"
              aria-label="Donasi"
            >
              <Heart size={15} className="fill-rose-400/30" />
            </button>

            {/* Primary CTA */}
            <Link
              href="/buat-lore"
              className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-celestia-950 font-extrabold text-xs transition-all shadow-md shadow-gold-400/20"
            >
              <PlusCircle size={14} />
              <span>Tulis Lore</span>
            </Link>
          </div>

          {/* ── Mobile Top Action Icons + Hamburger Trigger ── */}
          <div className="flex lg:hidden items-center gap-1.5">
            <button
              type="button"
              onClick={() => {
                setSearchModalMode("search");
                setSearchModalOpen(true);
              }}
              className="p-2 rounded-xl bg-celestia-950 border border-gold-300/20 text-gold-300 hover:bg-celestia-800 transition-colors"
              aria-label="Cari"
            >
              <Search size={18} />
            </button>

            <button
              type="button"
              onClick={() =>
                handleSelectTheme(theme === "daylight" ? "irminsul" : "daylight")
              }
              className="p-2 rounded-xl bg-celestia-950 border border-gold-300/20 text-parchment-dim hover:text-gold-300 transition-colors"
              aria-label="Ganti Tema Terang/Gelap"
              title="Ganti Tema Cepat"
            >
              {theme === "daylight" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gold-400/15 border border-gold-300/35 text-gold-300 font-bold text-xs hover:bg-gold-400/25 transition-colors"
              aria-label="Buka Menu Navigasi"
            >
              <Menu size={18} />
              <span className="hidden xs:inline">Menu</span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Modern Full-Height Slide-Over Hamburger Drawer (Mobile & Tablet) ── */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-black/65 backdrop-blur-sm animate-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="drawer-slide-in fixed inset-y-0 right-0 w-[88vw] max-w-[370px] bg-celestia-900 border-l border-gold-300/25 shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-gold-300/15 bg-celestia-950/60">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-gold-400 to-gold-500 flex items-center justify-center text-celestia-950">
                  <Sparkles size={16} />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-parchment leading-none">
                    Menu Navigasi
                  </p>
                  <p className="text-[10px] text-gold-300 font-semibold mt-0.5">
                    Teyvat Lore Archive
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-xl bg-celestia-800 text-parchment-dim hover:text-parchment border border-gold-300/15"
                aria-label="Tutup Menu"
              >
                <X size={18} />
              </button>
            </div>

            {/* Scrollable Drawer Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 space-y-5">
              {/* Quick Search Trigger inside Drawer */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setSearchModalMode("search");
                  setSearchModalOpen(true);
                }}
                className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-celestia-950 border border-gold-300/25 text-xs text-parchment-muted hover:border-gold-300/50 transition-colors"
              >
                <span className="flex items-center gap-2">
                  <Search size={15} className="text-gold-300" />
                  <span>Cari cerita, karakter, artefak...</span>
                </span>
                <span className="text-[10px] font-bold text-gold-300">695+</span>
              </button>

              {/* Segmented Theme Switcher inside Drawer */}
              <div className="p-2.5 rounded-2xl bg-celestia-950/80 border border-gold-300/15">
                <p className="text-[10px] font-bold uppercase tracking-wider text-parchment-muted mb-2 px-1 flex items-center gap-1.5">
                  <Palette size={12} className="text-gold-300" />
                  Tema Warna Tampilan
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {THEME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleSelectTheme(opt.id)}
                      className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-xl text-xs font-bold border transition-all ${
                        theme === opt.id
                          ? "bg-gold-400 text-celestia-950 border-gold-300 shadow-sm"
                          : "bg-celestia-900 text-parchment-dim border-gold-300/10"
                      }`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${opt.swatch}`} />
                      <span>{opt.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 2x2 Quick Bento Grid */}
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-parchment-muted mb-2 px-1">
                  Akses Cepat Utama
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      href: "/database",
                      label: "Database",
                      sub: "126 Char & Item",
                      icon: <Database size={16} className="text-gold-300" />,
                    },
                    {
                      href: "/katalog",
                      label: "Katalog Lore",
                      sub: "Cerita & Audio",
                      icon: <BookOpen size={16} className="text-sky-400" />,
                    },
                    {
                      href: "/database?tab=artifacts",
                      label: "Set Artefak",
                      sub: "63 Set Lengkap",
                      icon: <Crown size={16} className="text-amber-400" />,
                    },
                    {
                      href: "/timeline",
                      label: "Timeline",
                      sub: "Sejarah Teyvat",
                      icon: <Clock size={16} className="text-emerald-400" />,
                    },
                  ].map((tile) => (
                    <Link
                      key={tile.href}
                      href={tile.href}
                      className="p-3 rounded-xl bg-scroll-800 hover:bg-scroll-700 border border-gold-300/15 flex flex-col gap-1.5 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-lg bg-celestia-950 flex items-center justify-center border border-gold-300/15">
                        {tile.icon}
                      </div>
                      <div>
                        <p className="text-xs font-extrabold text-parchment leading-tight">
                          {tile.label}
                        </p>
                        <p className="text-[10px] text-parchment-muted">{tile.sub}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Full Menu Links */}
              <div className="space-y-1">
                <p className="text-[10px] font-bold uppercase tracking-wider text-parchment-muted mb-1.5 px-1">
                  Jelajah Lengkap
                </p>
                {[
                  { href: "/", label: "Beranda Utama", icon: <Home size={15} /> },
                  { href: "/kategori/archon-quest", label: "Archon Quest (7 Bangsa)", icon: <Scroll size={15} /> },
                  { href: "/kategori/story-quest", label: "Story Quest Karakter", icon: <Shield size={15} /> },
                  { href: "/kategori/world-lore", label: "World Lore & Khaenri'ah", icon: <Compass size={15} /> },
                  { href: "/kategori/character-backstory", label: "Biografi & Suara Jepang (JP)", icon: <Headphones size={15} /> },
                  { href: "/glosarium", label: "Faksi & Glosarium Istilah", icon: <BookMarked size={15} /> },
                  { href: "/perpustakaan", label: "Perpustakaan Kitab & 62 Boss", icon: <Skull size={15} /> },
                  { href: "/community", label: "Forum Teori Komunitas", icon: <Users size={15} /> },
                  { href: "/tentang", label: "Tentang Teyvat Lore", icon: <Info size={15} /> },
                ].map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors ${
                        active
                          ? "bg-gold-400/15 text-gold-300 border border-gold-300/30 font-bold"
                          : "text-parchment-dim hover:bg-celestia-800 hover:text-parchment"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="text-gold-300">{item.icon}</span>
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight size={14} className="text-parchment-muted" />
                    </Link>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setSearchModalMode("bookmarks");
                    setSearchModalOpen(true);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold text-parchment-dim hover:bg-celestia-800 hover:text-parchment transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <Bookmark size={15} className="text-gold-300" />
                    <span>Daftar Bacaan &amp; Bookmark</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gold-400/20 text-gold-300">
                    {bookmarkCount}
                  </span>
                </button>
              </div>
            </div>

            {/* Sticky Drawer Footer Actions */}
            <div className="p-4 border-t border-gold-300/15 bg-celestia-950/70 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setShowDonateModal(true);
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border border-rose-500/35 bg-rose-500/10 text-rose-400 font-bold text-xs"
              >
                <Heart size={14} className="fill-rose-400/40" />
                <span>Donasi</span>
              </button>

              <Link
                href="/buat-lore"
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 text-celestia-950 font-extrabold text-xs shadow-md"
              >
                <PlusCircle size={14} />
                <span>Tulis Lore</span>
              </Link>
            </div>
          </aside>
        </div>
      )}

      {/* Modal Donasi Resmi */}
      {showDonateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fade-in"
          onClick={() => setShowDonateModal(false)}
        >
          <div
            className="bg-celestia-900 border border-gold-300/35 rounded-2xl max-w-md w-full p-6 sm:p-7 text-center shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowDonateModal(false)}
              className="absolute top-4 right-4 text-parchment-muted hover:text-parchment p-1.5 rounded-lg hover:bg-celestia-800 transition-colors"
              aria-label="Tutup"
            >
              <X size={18} />
            </button>
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 flex items-center justify-center text-rose-400">
              <Heart size={28} className="fill-rose-400" />
            </div>
            <h3 className="text-xl font-extrabold text-parchment mb-2">
              Dukung Teyvat Lore
            </h3>
            <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed mb-5">
              Teyvat Lore adalah proyek arsip komunitas gratis tanpa iklan. Dukungan Anda membantu kami membiayai server, CDN, dan riset naskah lore Genshin Impact dalam bahasa Indonesia.
            </p>

            <div className="p-3.5 rounded-xl bg-celestia-950 border border-gold-300/25 mb-5 text-left space-y-1.5">
              <p className="text-[11px] uppercase font-bold text-gold-300 tracking-wider flex items-center gap-1.5">
                <Sparkles size={12} />
                Tautan Donasi Resmi
              </p>
              <a
                href={donationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs sm:text-sm text-gold-300 hover:underline font-mono font-semibold break-all flex items-center justify-between gap-2 p-2 rounded-lg bg-gold-400/10 border border-gold-400/25"
              >
                <span>{donationUrl}</span>
                <ExternalLink size={14} className="shrink-0" />
              </a>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href={donationUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShowDonateModal(false)}
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-rose-500 hover:bg-rose-400 text-white font-bold text-sm transition-colors shadow-lg"
              >
                <Heart size={16} className="fill-white" />
                <span>Lanjutkan ke SociaBuzz</span>
                <ExternalLink size={15} />
              </a>
              <button
                onClick={() => setShowDonateModal(false)}
                className="w-full py-2 rounded-xl bg-celestia-800 hover:bg-celestia-750 text-parchment-dim text-xs font-semibold transition-colors"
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
