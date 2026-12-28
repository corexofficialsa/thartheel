// Website language: English (default) or Malayalam, remembered in a cookie.
export type Lang = "en" | "ml";
export const LANG_COOKIE = "site_lang";
export const toLang = (value: string | undefined): Lang => (value === "ml" ? "ml" : "en");
