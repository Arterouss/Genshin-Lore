import type { Metadata } from "next";
import { Cinzel } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["400", "600", "700", "900"],
});

export const metadata: Metadata = {
  title: "Teyvat Lore — Arsip Cerita & Ensiklopedia Lore Genshin Impact Bahasa Indonesia",
  description:
    "Baca ringkasan alur cerita dan ensiklopedia lore Genshin Impact dalam Bahasa Indonesia: Archon Quest, Story Quest, World Lore, Biografi 126 Karakter, Senjata, dan Artefak.",
  keywords: ["Genshin Impact", "Lore", "Bahasa Indonesia", "Teyvat", "Ringkasan Cerita", "Ensiklopedia"],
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
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
