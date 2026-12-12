import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import "./globals.css";
import { AudioProvider } from "@/context/AudioContext";
import AudioPlayerBar from "@/components/AudioPlayerBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Teyvat Lore — Arsip & Audio Ringkasan Lore Genshin Impact Bahasa Indonesia",
  description:
    "Baca dan dengarkan ringkasan lore Genshin Impact dalam Bahasa Indonesia. Nikmati cerita backstory karakter, Archon Quest, World Quest, dan lebih banyak dalam 10–25 menit.",
  keywords: ["Genshin Impact", "Lore", "Bahasa Indonesia", "Teyvat", "Ringkasan Cerita", "Audio"],
  other: {
    google: "notranslate",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      data-theme="irminsul"
      suppressHydrationWarning
      className={`${cinzel.variable} h-full notranslate`}
      translate="no"
    >
      <head>
        <meta name="google" content="notranslate" />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('teyvat_lore_theme_v2');if(t==='daylight'||t==='celestia'||t==='irminsul'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col notranslate" translate="no">
        <AudioProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <AudioPlayerBar />
        </AudioProvider>
      </body>
    </html>
  );
}
