"use client";

import Link from "next/link";
import { Clock, BookOpen, Scroll, Compass, ArrowRight } from "lucide-react";
import type { StoryMeta } from "@/types/story";
import ElementBadge from "./ElementBadge";

const CATEGORY_LABEL: Record<string, string> = {
  "archon-quest": "Archon Quest",
  "story-quest": "Story Quest",
  "world-lore": "World Lore",
  "character-backstory": "Biografi Karakter",
};

export default function StoryCard({ story }: { story: StoryMeta }) {
  const isCharacterStory = story.category === "character-backstory";

  return (
    <article className="primogem-corner group relative flex flex-col bg-scroll-800 border border-gold-300/15 rounded-2xl overflow-hidden hover:border-gold-300/45 transition-all duration-300">
      {/* ── Visual Header: Karakter Photo vs. Quest Chronicle Header ── */}
      {story.coverImage ? (
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-celestia-950/90 border-b border-gold-300/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={story.coverImage}
            alt={story.character || story.title}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            onError={(e) => {
              const target = e.currentTarget;
              if (story.character && !target.src.includes("gi.yatta.moe")) {
                const charClean = story.character.replace(/[\s'-]/g, "");
                target.src = `https://gi.yatta.moe/assets/UI/UI_AvatarIcon_${charClean}.png`;
              }
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-scroll-800 via-transparent to-black/40 pointer-events-none" />

          {story.rarity && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-black px-2.5 py-1 rounded-lg border shadow-xl backdrop-blur-md ${
                  story.rarity === 5
                    ? "bg-amber-950/90 text-amber-300 border-amber-400/80"
                    : "bg-purple-950/90 text-purple-200 border-purple-400/80"
                }`}
                title={`Karakter Bintang ${story.rarity} (${story.rarity}★)`}
              >
                <span className="text-[10px] tracking-tight text-amber-300">
                  {story.rarity === 5 ? "★★★★★" : "★★★★"}
                </span>
                <span className="font-extrabold">{story.rarity}★</span>
              </span>
            </div>
          )}

          {story.element && story.element !== "none" && (
            <div className="absolute top-2.5 right-2.5 z-10 drop-shadow-md">
              <ElementBadge element={story.element} />
            </div>
          )}
        </div>
      ) : (
        <div className="relative w-full h-24 overflow-hidden bg-gradient-to-br from-celestia-950 via-celestia-900 to-scroll-800 border-b border-gold-300/15 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3 z-10">
            <div className="w-10 h-10 rounded-xl bg-gold-400/10 border border-gold-300/30 flex items-center justify-center text-gold-300 shadow-inner group-hover:scale-105 transition-transform">
              {story.category === "archon-quest" ? (
                <Scroll size={20} className="text-gold-300" />
              ) : (
                <Compass size={20} className="text-sky-400" />
              )}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-gold-300 block">
                {CATEGORY_LABEL[story.category] ?? story.category}
              </span>
              <span className="text-xs font-semibold text-parchment">
                Wilayah {story.region}
              </span>
            </div>
          </div>
        </div>
      )}

      <div className="p-5 flex flex-col gap-3 flex-1">
        {/* Category & Region badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs text-parchment-dim bg-celestia-700/80 px-2.5 py-0.5 rounded-full border border-celestia-500">
              {CATEGORY_LABEL[story.category] ?? story.category}
            </span>
            <span className="text-xs text-parchment-dim font-medium">{story.region}</span>
            {!story.coverImage && story.element && story.element !== "none" && (
              <ElementBadge element={story.element} />
            )}
          </div>
          <span className="flex items-center gap-1 text-parchment-muted text-xs">
            <Clock size={12} />
            {story.readingTime}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-parchment font-extrabold text-base leading-snug group-hover:text-gold-300 transition-colors">
          {story.title}
        </h3>

        {/* Character (if present) */}
        {story.character && (
          <p className="text-gold-300 text-xs font-semibold -mt-1">
            Tokoh: <span className="text-parchment-dim">{story.character}</span>
          </p>
        )}

        {/* Summary */}
        <p className="text-parchment-dim text-xs leading-relaxed line-clamp-3 flex-1">
          {story.summary}
        </p>

        {/* Divider */}
        <div className="gold-divider" />

        {/* Pure Read Lore Action */}
        <Link
          href={`/lore/${story.slug}`}
          className="w-full flex items-center justify-between bg-gold-400/12 hover:bg-gold-400/22 border border-gold-300/30 hover:border-gold-300/60 text-gold-300 text-xs font-bold py-2.5 px-3.5 rounded-xl transition-all"
        >
          <span className="flex items-center gap-1.5">
            <BookOpen size={13} />
            <span>{isCharacterStory ? "Baca Biografi Karakter" : "Baca Naskah Lore"}</span>
          </span>
          <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
