"use client";

import { createContext, useContext } from "react";
import type { Lang } from "@/lib/i18n/lang";
import { SITE_COPY } from "@/lib/i18n/site-copy";

const LangContext = createContext<Lang>("en");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

export const useLang = () => useContext(LangContext);
export const useCopy = () => SITE_COPY[useContext(LangContext)];
