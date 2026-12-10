export interface SavedStoryItem {
  slug: string;
  title: string;
  region: string;
  category: string;
  savedAt: string;
}

export interface ReadingHistoryItem {
  slug: string;
  title: string;
  region: string;
  progress: number; // 0-100
  lastReadAt: string;
}

export type ReaderFontSize = "sm" | "base" | "lg";

const BOOKMARKS_KEY = "teyvat_lore_bookmarks_v1";
const HISTORY_KEY = "teyvat_lore_history_v1";
const FONT_SIZE_KEY = "teyvat_lore_font_size_v1";

export function getBookmarks(): SavedStoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(BOOKMARKS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isBookmarked(slug: string): boolean {
  return getBookmarks().some((b) => b.slug === slug);
}

export function toggleBookmark(item: Omit<SavedStoryItem, "savedAt">): boolean {
  if (typeof window === "undefined") return false;
  const current = getBookmarks();
  const exists = current.some((b) => b.slug === item.slug);
  const next = exists
    ? current.filter((b) => b.slug !== item.slug)
    : [{ ...item, savedAt: new Date().toISOString() }, ...current].slice(0, 50);
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("teyvat-prefs-updated"));
  } catch {}
  return !exists;
}

export function getReadingHistory(): ReadingHistoryItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveReadingProgress(item: Omit<ReadingHistoryItem, "lastReadAt">): void {
  if (typeof window === "undefined") return;
  const current = getReadingHistory().filter((h) => h.slug !== item.slug);
  const next: ReadingHistoryItem[] = [
    { ...item, lastReadAt: new Date().toISOString() },
    ...current,
  ].slice(0, 12);
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    window.dispatchEvent(new Event("teyvat-prefs-updated"));
  } catch {}
}

export function getReaderFontSize(): ReaderFontSize {
  if (typeof window === "undefined") return "base";
  try {
    const val = localStorage.getItem(FONT_SIZE_KEY);
    if (val === "sm" || val === "base" || val === "lg") return val;
  } catch {}
  return "base";
}

export function setReaderFontSize(size: ReaderFontSize): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(FONT_SIZE_KEY, size);
  } catch {}
}
