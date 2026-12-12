import { getAllStories } from "@/lib/stories";
import StoryCard from "@/components/StoryCard";
import HeroCinematicBanner from "@/components/HeroCinematicBanner";
import ContinueReadingWidget from "@/components/ContinueReadingWidget";
import communityTheories from "@/data/community-theories.json";
import {
  Sparkles,
  BookOpen,
  Globe,
  Database,
  Scroll,
  MessageSquare,
  ArrowRight,
  Flame,
  Wind,
  Mountain,
  Zap,
  Droplets,
  Leaf,
  Snowflake,
  Clock,
  Heart,
  Compass,
  Users,
  ChevronRight,
  BookMarked,
  Skull,
  Crown,
} from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  const allStories = getAllStories();

  const featuredStories = allStories
    .filter((s) => s.category === "archon-quest")
    .slice(0, 4);

  const displayStories =
    featuredStories.length >= 4 ? featuredStories : allStories.slice(0, 4);

  const featuredTheories = communityTheories.slice(0, 3);

  const nations = [
    {
      name: "Mondstadt",
      archon: "Barbatos (Venti)",
      element: "Anemo",
      accent: "border-teal-400/30 hover:border-teal-400/60",
      icon: <Wind size={18} className="text-anemo" />,
      tagline: "Kota Kebebasan & Nyanyian Angin",
      desc: "Negeri padang rumput yang dilindungi Empat Angin di bawah bimbingan Sang Dewa Kebebasan.",
    },
    {
      name: "Liyue",
      archon: "Morax (Zhongli)",
      element: "Geo",
      accent: "border-amber-400/30 hover:border-amber-400/60",
      icon: <Mountain size={18} className="text-geo" />,
      tagline: "Pelabuhan Kontrak & Batu Abadi",
      desc: "Pusat perdagangan terkaya di Teyvat tempat perjanjian suci diukir sejak era Guili Assembly.",
    },
    {
      name: "Inazuma",
      archon: "Beelzebul (Raiden Ei)",
      element: "Electro",
      accent: "border-purple-400/30 hover:border-purple-400/60",
      icon: <Zap size={18} className="text-electro" />,
      tagline: "Kepulauan Petir & Keabadian",
      desc: "Negeri kepulauan di balik badai petir yang mengejar ketenangan abadi melampaui waktu.",
    },
    {
      name: "Sumeru",
      archon: "Buer (Nahida)",
      element: "Dendro",
      accent: "border-lime-400/30 hover:border-lime-400/60",
      icon: <Leaf size={18} className="text-dendro" />,
      tagline: "Hutan Kebijaksanaan & Irminsul",
      desc: "Pusat ilmu pengetahuan Akademiya dan padang pasir Raja Deshret tempat akar pohon dunia tumbuh.",
    },
    {
      name: "Fontaine",
      archon: "Focalors / Neuvillette",
      element: "Hydro",
      accent: "border-sky-400/30 hover:border-sky-400/60",
      icon: <Droplets size={18} className="text-hydro" />,
      tagline: "Pengadilan Air & Opera Keadilan",
      desc: "Bangsa teknologi dan hukum tempat ramalan kuno dipatahkan lewat kembalinya Otoritas Naga Hydro.",
    },
    {
      name: "Natlan",
      archon: "Haborym (Mavuika)",
      element: "Pyro",
      accent: "border-rose-400/30 hover:border-rose-400/60",
      icon: <Flame size={18} className="text-pyro" />,
      tagline: "Enam Suku Pejuang & Api Suci",
      desc: "Tanah vulkanik tempat manusia dan Saurian bertempur bersama menahan invasi jurang Abyss.",
    },
    {
      name: "Snezhnaya",
      archon: "Tsaritsa (Archon Cryo)",
      element: "Cryo",
      accent: "border-cyan-400/30 hover:border-cyan-400/60",
      icon: <Snowflake size={18} className="text-cryo" />,
      tagline: "Istana Zapolyarny & Ambisi Fatui",
      desc: "Negeri musim dingin abadi di bawah Tsaritsa dan sebelas Fatui Harbingers yang mengumpulkan Gnosis.",
    },
    {
      name: "Khaenri'ah",
      archon: "Bangsa Tanpa Dewa",
      element: "Abyss",
      accent: "border-indigo-400/30 hover:border-indigo-400/60",
      icon: <Compass size={18} className="text-purple-400" />,
      tagline: "Peradaban Khemia & Cataclysm",
      desc: "Kerajaan manusia bawah tanah yang runtuh dihantam kutukan surga 500 tahun silam.",
    },
  ];

  const bentoPortals = [
    {
      href: "/database",
      badge: "1.700+ Data",
      title: "Database Karakter & Item",
      desc: "126 karakter, 256 senjata, 409 makanan, batu alam, dan 591 material.",
      icon: <Database size={20} className="text-gold-300" />,
    },
    {
      href: "/database?tab=artifacts",
      badge: "63 Set Artefak",
      title: "Arsip Lore 5 Bagian Artefak",
      desc: "Kisah tersembunyi di setiap Flower, Plume, Sands, Goblet, dan Circlet.",
      icon: <Crown size={20} className="text-amber-400" />,
    },
    {
      href: "/katalog",
      badge: "Cerita & Biografi",
      title: "Katalog Cerita & Karakter",
      desc: "Rangkuman Archon Quest, Story Quest, World Lore, dan biografi lengkap 126 karakter.",
      icon: <BookOpen size={20} className="text-emerald-400" />,
    },
    {
      href: "/timeline",
      badge: "Kronologi",
      title: "Timeline Sejarah Teyvat",
      desc: "Urutan peristiwa dari Era Tujuh Naga Purba, Cataclysm, hingga Snezhnaya.",
      icon: <Clock size={20} className="text-sky-400" />,
    },
    {
      href: "/glosarium",
      badge: "Faksi & Istilah",
      title: "Fatui, Hexenzirkel & Kamus",
      desc: "Struktur 11 Fatui Harbingers, Five Sinners, Descender, Gnosis, & Irminsul.",
      icon: <BookMarked size={20} className="text-purple-400" />,
    },
    {
      href: "/perpustakaan",
      badge: "Kitab & 62 Boss",
      title: "Perpustakaan & Weekly Boss",
      desc: "Bedah kitab Before Sun and Moon serta profil asal-usul 62 Boss Teyvat.",
      icon: <Skull size={20} className="text-rose-400" />,
    },
  ];

  return (
    <>
      {/* 1. Modern Split Editorial Hero + Cinematic Video Stage */}
      <HeroCinematicBanner />

      {/* 2. Widget Lanjut Baca & Bookmark (otomatis muncul jika ada riwayat) */}
      <ContinueReadingWidget />

      {/* 3. Bento Portal Hub (Navigasi Fitur Utama yang Jelas & Modern) */}
      <section id="arsip-konten" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300">
              Menu Eksplorasi Cepat
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment mt-1">
              Pusat Ensiklopedia Teyvat
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-parchment-muted max-w-md">
            Pilih kategori arsip yang ingin kamu telusuri—mulai dari data item in-game hingga sejarah kosmologi kuno.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {bentoPortals.map((portal) => (
            <Link
              key={portal.href}
              href={portal.href}
              className="primogem-corner group p-5 sm:p-6 rounded-2xl bg-scroll-800 hover:bg-scroll-700 border border-gold-300/15 hover:border-gold-300/45 transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3.5">
                  <div className="w-10 h-10 rounded-xl bg-celestia-950 border border-gold-300/20 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {portal.icon}
                  </div>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-gold-400/12 text-gold-300 border border-gold-300/25">
                    {portal.badge}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-parchment group-hover:text-gold-300 transition-colors mb-1.5">
                  {portal.title}
                </h3>
                <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed">
                  {portal.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-gold-300/10 flex items-center justify-between text-xs font-bold text-gold-300">
                <span>Buka Halaman</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Sorotan Archon Quest Pilihan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-gold-300/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
              <Scroll size={13} /> Alur Cerita Utama
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment mt-1">
              Sorotan Kronik Archon Quest
            </h2>
          </div>

          <Link
            href="/katalog"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gold-300 hover:text-gold-200 py-2 px-4 rounded-xl bg-scroll-800 hover:bg-scroll-700 border border-gold-300/25 transition-colors self-start sm:self-auto"
          >
            <span>Lihat Semua Katalog</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {displayStories.map((story) => (
            <StoryCard key={story.slug} story={story} />
          ))}
        </div>
      </section>

      {/* 5. Delapan Wilayah Bangsa Teyvat */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-gold-300/15">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
            <Globe size={13} /> Geografi &amp; Kekuasaan
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment mt-1">
            Delapan Bangsa &amp; Peradaban Teyvat
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nations.map((nation) => (
            <div
              key={nation.name}
              className={`primogem-corner rounded-2xl p-5 bg-scroll-800 border transition-all flex flex-col justify-between ${nation.accent}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl bg-celestia-950 border border-gold-300/15 flex items-center justify-center">
                    {nation.icon}
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-celestia-950 text-parchment-dim border border-gold-300/15">
                    {nation.element}
                  </span>
                </div>

                <h3 className="text-lg font-extrabold text-parchment mb-0.5">
                  {nation.name}
                </h3>
                <p className="text-[11px] font-semibold text-gold-300 mb-2">
                  {nation.archon}
                </p>
                <p className="text-xs text-parchment-dim leading-relaxed mb-4">
                  {nation.desc}
                </p>
              </div>

              <Link
                href={`/database?tab=characters&q=${encodeURIComponent(nation.name)}`}
                className="pt-3 border-t border-gold-300/10 inline-flex items-center justify-between text-xs font-bold text-gold-300 hover:underline"
              >
                <span>Karakter {nation.name}</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Sorotan Teori Komunitas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 border-t border-gold-300/15">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
              <MessageSquare size={13} /> Diskusi Pengelana
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment mt-1">
              Teori Populer Komunitas
            </h2>
          </div>

          <Link
            href="/community"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-gold-300 py-2 px-4 rounded-xl bg-scroll-800 hover:bg-scroll-700 border border-gold-300/25 transition-colors self-start sm:self-auto"
          >
            <span>Buka Forum Komunitas</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {featuredTheories.map((theory) => (
            <Link
              key={theory.id}
              href={`/community/${theory.slug}`}
              className="primogem-corner group bg-scroll-800 hover:bg-scroll-700 border border-gold-300/15 hover:border-gold-300/45 rounded-2xl overflow-hidden transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] overflow-hidden bg-celestia-950">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={theory.coverImageUrl}
                    alt={theory.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 bg-black/75 backdrop-blur-md border border-white/15 px-2.5 py-0.5 rounded-full text-[10px] font-bold text-teal-200">
                    {theory.topic}
                  </div>
                </div>

                <div className="p-5">
                  <div className="flex items-center gap-2.5 text-[11px] text-parchment-muted mb-2">
                    <span>Oleh {theory.authorName}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {theory.readingTime}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-base text-parchment group-hover:text-gold-300 transition-colors line-clamp-2 mb-2 leading-snug">
                    {theory.title}
                  </h3>

                  <p className="text-xs text-parchment-dim line-clamp-3 leading-relaxed">
                    {theory.summary}
                  </p>
                </div>
              </div>

              <div className="px-5 pb-4 pt-3 border-t border-gold-300/10 flex items-center justify-between text-xs text-parchment-muted">
                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1 text-gold-300 font-semibold">
                    <Heart size={12} />
                    {theory.likesCount}
                  </span>
                  <span className="flex items-center gap-1">
                    <MessageSquare size={12} />
                    {theory.commentsCount}
                  </span>
                </div>
                <span className="text-gold-300 font-bold group-hover:underline">
                  Baca →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. CTA Kontribusi & Dukungan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="primogem-corner rounded-3xl p-6 sm:p-10 border border-gold-300/25 bg-scroll-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gold-300 flex items-center gap-1.5">
              <Users size={14} /> Kolaborasi Terbuka
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-parchment">
              Punya Analisis atau Teori Lore Sendiri?
            </h2>
            <p className="text-xs sm:text-sm text-parchment-dim leading-relaxed">
              Kirimkan catatan riset, teori konspirasi, atau analisis mendalam kamu untuk dipublikasikan di portal komunitas Teyvat Lore.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Link
              href="/buat-lore"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-gold-400 to-gold-500 hover:from-gold-300 hover:to-gold-400 text-celestia-950 font-extrabold text-xs sm:text-sm shadow-md transition-all"
            >
              <Sparkles size={15} />
              <span>Tulis Teori Baru</span>
            </Link>

            <a
              href="https://sociabuzz.com/yulverynth76"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-rose-500/35 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs sm:text-sm transition-all"
            >
              <Heart size={15} className="fill-rose-400" />
              <span>Dukung Server</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
