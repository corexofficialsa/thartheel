"use client";

import { ChevronDown } from "lucide-react";
import { DisplayText } from "@/components/brand/display-text";
import { CONTACT_EMAIL, FAQ_UPDATED, formatLongDate } from "@/lib/site";
import { Eyebrow } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";
import { useCopy } from "@/components/i18n/lang-provider";

function Answer({ text }: { text: string }) {
  const [before, after] = text.split("{email}");
  if (after === undefined) return <>{text}</>;
  return (
    <>
      {before}
      <a href={`mailto:${CONTACT_EMAIL}`} className="text-highlight underline underline-offset-4">
        {CONTACT_EMAIL}
      </a>
      {after}
    </>
  );
}


export function FaqSection({ showHeading = true }: { showHeading?: boolean }) {
  const t = useCopy();
  const FAQS = t.faq.items;
  return (
    <section id="faq" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-24 md:px-10">
      <div className={showHeading ? "grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16" : "mx-auto max-w-3xl"}>
        {showHeading && (
        <Reveal className="md:sticky md:top-24 md:self-start">
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]"><DisplayText>{t.faq.title}</DisplayText></h2>
          <p className="mt-4 text-sm text-muted-foreground">{t.faq.updated} {formatLongDate(FAQ_UPDATED)}</p>
        </Reveal>
        )}
        <div className="divide-y divide-border border-y border-border">
          {FAQS.map((item) => (
            <details key={item.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg py-4 text-left text-lg font-medium transition-colors hover:text-highlight focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180" />
              </summary>
              <p className="max-w-[62ch] pb-5 text-sm leading-relaxed text-muted-foreground"><Answer text={item.a} /></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
