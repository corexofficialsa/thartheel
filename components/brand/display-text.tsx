"use client";

import { useLang } from "@/components/i18n/lang-provider";
import { anandhiFont } from "@/lib/fonts";
import { anandhiRuns } from "@/lib/i18n/ml-anandhi";

const MALAYALAM = /[\u0D00-\u0D7F]/;

/**
 * Heading text in the brand fonts. Malayalam is shown in ML-TA Anandhi
 * (converted to that font's key codes); the real Malayalam text stays in
 * the page for screen readers, search engines and copying.
 */
export function DisplayText({ children }: { children: React.ReactNode }) {
  const lang = useLang();
  if (lang !== "ml" || typeof children !== "string" || !MALAYALAM.test(children)) return <>{children}</>;
  return (
    <>
      <span aria-hidden="true" className="select-none">
        {anandhiRuns(children).map((run, i) =>
          run.anandhi ? (
            <span key={i} className={anandhiFont.className} data-anandhi="">
              {run.text}
            </span>
          ) : (
            <span key={i}>{run.text}</span>
          ),
        )}
      </span>
      <span className="sr-only">{children}</span>
    </>
  );
}
