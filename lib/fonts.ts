import localFont from "next/font/local";
import { Noto_Naskh_Arabic } from "next/font/google";

// Brand Guide: "Mirqath Display" (the logo lettering) for English headings,
// in capitals. Taken from the copy embedded in the official Brand Guide PDF:
// it has A-Z and 0-9; punctuation falls back to Jost letter by letter.
export const displayFont = localFont({
  src: "../app/fonts/MirqathDisplay.ttf",
  variable: "--font-display",
  display: "swap",
  fallback: ["sans-serif"],
});

// Brand Guide: Foda for Arabic names and titles only (the academy name,
// programme names). File supplied by the academy: app/fonts/FodaFreeFont.ttf.
export const arabicFont = localFont({
  src: "../app/fonts/FodaFreeFont.ttf",
  display: "swap",
  fallback: ["Noto Naskh Arabic", "serif"],
});

// Qur'an ayahs must never use a decorative font. The Brand Guide asks for
// KFGQPC Hafs Uthmanic Script; until that file is added, ayahs use a plain
// Naskh face.
export const ayahFont = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
});

// Brand Guide: ML-TA Anandhi for Malayalam headings. It is an older,
// non-Unicode font (Malayalam letters on English keys), so headings are
// converted with lib/i18n/ml-anandhi.ts before they are shown in it.
export const anandhiFont = localFont({
  src: "../app/fonts/MLTAAnandhi.ttf",
  display: "swap",
  preload: false,
  fallback: ["sans-serif"],
});
