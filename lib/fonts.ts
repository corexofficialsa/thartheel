import { Noto_Naskh_Arabic } from "next/font/google";

// Arabic face for names and titles (and the registration recitation prompt).
// The Brand Guide asks for Foda (Arabic names and titles) and KFGQPC Hafs
// Uthmanic Script (ayahs); Noto Naskh stands in until those files are added.
export const arabicFont = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
});
