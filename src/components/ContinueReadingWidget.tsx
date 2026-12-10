"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  getBookmarks,
  getReadingHistory,
  type SavedStoryItem,
  type ReadingHistoryItem,
} from "@/lib/reader-prefs";
import { Bookmark, Clock, ArrowRight } from "lucide-react";

export default function ContinueReadingWidget() {
  const [bookmarks, setBookmarks] = useState<SavedStoryItem[]>([]);
  const [history, setHistory] = useState<ReadingHistoryItem[]>([]);

  useEffect(() => {
    const load = () => {
      setBookmarks(getBookmarks());
      setHistory(getReadingHistory());
    };
    load();
    window.addEventListener("teyvat-prefs-updated", load);
    return () => window.removeEventListener("teyvat-prefs-updated", load);
  }, []);

  if (bookmarks.length === 0 && history.length === 0) return null;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
      <div className="rounded-2xl bg-celestia-900/80 border border-gold-300/20 p-5 sm:p-6 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {history.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-emerald-300 mb-3 flex items-center gap-1.5">
                <Clock size={14} /> Lanjut Baca Terakhir
              </h3>
              <div className="space-y-2">
                {history.slice(0, 3).map((item) => (
                  <Link
                    key={item.slug}
                    href={`/lore/${item.slug}`}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-celestia-950/80 hover:bg-celestia-800 border border-emerald-400/20 hover:border-emerald-400/45 transition-all group"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="text-xs sm:text-sm font-bold text-parchment group-hover:text-gold-200 truncate">
                        {item.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-parchment-muted">{item.region}</span>
                        <div className="flex-1 max-w-28 h-1.5 bg-celestia-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-emerald-400 to-gold-300"
                            style={{ width: `${Math.max(5, item.progress)}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-emerald-300">
                          {item.progress}%
                        </span>
                      </div>
                    </div>
                    <ArrowRight size={14} className="text-emerald-300 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}

          {bookmarks.length > 0 && (
            <div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-gold-300 mb-3 flex items-center gap-1.5">
                <Bookmark size={14} /> Bookmark Tersimpan ({bookmarks.length})
              </h3>
              <div className="space-y-2">
                {bookmarks.slice(0, 3).map((bm) => (
                  <Link
                    key={bm.slug}
                    href={`/lore/${bm.slug}`}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-celestia-950/80 hover:bg-celestia-800 border border-gold-300/15 hover:border-gold-300/40 transition-all group"
                  >
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-parchment group-hover:text-gold-200 truncate">
                        {bm.title}
                      </p>
                      <p className="text-[10px] text-parchment-muted">{bm.region}</p>
                    </div>
                    <ArrowRight size={14} className="text-gold-300 shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
