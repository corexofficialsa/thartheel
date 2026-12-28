"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANG_COOKIE } from "@/lib/i18n/lang";
import { useCopy, useLang } from "./lang-provider";

// Switches the website between English and Malayalam. The choice is kept in
// a cookie for a year; the page re-renders on the server in the new language.
export function LangToggle({ className }: { className?: string }) {
  const lang = useLang();
  const t = useCopy();
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  return (
    <Button
      type="button"
      variant="ghost"
      className={className}
      disabled={pending}
      aria-label={t.nav.switchLabel}
      lang={lang === "en" ? "ml" : "en"}
      onClick={() => {
        document.cookie = `${LANG_COOKIE}=${lang === "en" ? "ml" : "en"}; path=/; max-age=31536000; samesite=lax`;
        startTransition(() => router.refresh());
      }}
    >
      <Languages className="size-4" strokeWidth={1.5} />
      {t.nav.switchTo}
    </Button>
  );
}
