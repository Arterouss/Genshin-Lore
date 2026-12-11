import Link from "next/link";
import { Sparkles, Heart } from "lucide-react";

export default function Footer() {
  const donationUrl =
    process.env.NEXT_PUBLIC_DONATION_URL?.trim() || "https://sociabuzz.com/yulverynth76";

  return (
    <footer className="border-t border-gold-300/15 bg-celestia-950 text-parchment-dim mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1 space-y-3">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gold-400/15 border border-gold-300/35 flex items-center justify-center">
                <Sparkles size={16} className="text-gold-300" />
              </div>
              <span
                className="text-lg font-black tracking-wider text-gold-200"
                style={{ fontFamily: "Cinzel, Georgia, serif" }}
              >
                Teyvat Lore
              </span>
            </Link>
            <p className="text-xs text-parchment-dim leading-relaxed max-w-xs">
              Arsip independen kisah Teyvat, ensiklopedia 126 karakter, 256 senjata, 63 set artefak,
              dan komunitas teoretikus Genshin Impact Bahasa Indonesia.
            </p>
          </div>

          {/* Arsip & Sejarah */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-300 mb-3">
              Cerita &amp; Sejarah
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/katalog" className="hover:text-gold-200 transition-colors">
                  Katalog Cerita &amp; Audio
                </Link>
              </li>
              <li>
                <Link href="/timeline" className="hover:text-gold-200 transition-colors">
                  Timeline Sejarah Teyvat
                </Link>
              </li>
              <li>
                <Link href="/glosarium" className="hover:text-gold-200 transition-colors">
                  Faksi &amp; Glosarium Istilah
                </Link>
              </li>
              <li>
                <Link href="/perpustakaan" className="hover:text-gold-200 transition-colors">
                  Perpustakaan Kitab &amp; 62 Boss
                </Link>
              </li>
            </ul>
          </div>

          {/* Database */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-300 mb-3">
              Database Teyvat
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/database" className="hover:text-gold-200 transition-colors">
                  Karakter &amp; Senjata
                </Link>
              </li>
              <li>
                <Link
                  href="/database?tab=artifacts"
                  className="hover:text-gold-200 transition-colors"
                >
                  63 Set Artefak (Lore 5 Bagian)
                </Link>
              </li>
              <li>
                <Link
                  href="/database?tab=foods"
                  className="hover:text-gold-200 transition-colors"
                >
                  Makanan &amp; Bahan Dunia
                </Link>
              </li>
              <li>
                <Link
                  href="/database?tab=materials"
                  className="hover:text-gold-200 transition-colors"
                >
                  Material Penguatan &amp; Relik
                </Link>
              </li>
            </ul>
          </div>

          {/* Komunitas */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold-300 mb-3">
              Komunitas &amp; Dukungan
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/community" className="hover:text-gold-200 transition-colors">
                  Forum Teori Komunitas
                </Link>
              </li>
              <li>
                <Link href="/buat-lore" className="hover:text-gold-200 transition-colors">
                  Kirim Teori / Naskah Baru
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-gold-200 transition-colors">
                  Tentang Teyvat Lore
                </Link>
              </li>
              <li>
                <a
                  href={donationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-rose-300 hover:text-rose-200 font-semibold transition-colors pt-1"
                >
                  <Heart size={12} className="fill-rose-400 text-rose-400" />
                  <span>Dukung Server (SociaBuzz)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-gold-300/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-parchment-muted text-center sm:text-left">
          <p>
            Dibuat untuk komunitas pengelana Genshin Impact Indonesia. Seluruh hak cipta game &amp; aset milik HoYoverse.
          </p>
          <p className="text-gold-300/80 font-medium">Tekan Ctrl + K kapan saja untuk cari cepat</p>
        </div>
      </div>
    </footer>
  );
}
