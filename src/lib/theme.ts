export type AppTheme = "irminsul" | "daylight" | "celestia";

const THEME_STORAGE_KEY = "teyvat_lore_theme_v2";

export const THEME_OPTIONS: {
  id: AppTheme;
  label: string;
  shortLabel: string;
  desc: string;
  swatch: string;
}[] = [
  {
    id: "irminsul",
    label: "Irminsul Cyan",
    shortLabel: "Irminsul",
    desc: "Tema gelap modern Slate & Teal khas pohon dunia",
    swatch: "bg-teal-400",
  },
  {
    id: "daylight",
    label: "Fontaine Terang",
    shortLabel: "Terang",
    desc: "Tema putih-biru jernih berkonsep arsip siang hari",
    swatch: "bg-sky-500",
  },
  {
    id: "celestia",
    label: "Celestia Emas",
    shortLabel: "Emas",
    desc: "Tema malam klasik dengan aksen emas Primogem",
    swatch: "bg-amber-400",
  },
];

export function getSavedTheme(): AppTheme {
  if (typeof window === "undefined") return "irminsul";
  try {
    const val = localStorage.getItem(THEME_STORAGE_KEY);
    if (val === "irminsul" || val === "daylight" || val === "celestia") {
      return val;
    }
  } catch {}
  return "irminsul";
}

export function applyTheme(theme: AppTheme): void {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
    window.dispatchEvent(new CustomEvent("teyvat-theme-change", { detail: theme }));
  } catch {}
}
