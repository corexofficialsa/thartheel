import localFont from "next/font/local";
import { Noto_Naskh_Arabic } from "next/font/google";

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
