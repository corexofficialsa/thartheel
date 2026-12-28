"use client";

import { HalfSymbol, TriWave } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";
import { useCopy } from "@/components/i18n/lang-provider";

export function BeyondSection() {
  const t = useCopy();
  return (
    <section>
      <TriWave />
      <div className="relative overflow-hidden bg-navy text-white">
        <HalfSymbol side="left" />
        <Reveal className="relative mx-auto max-w-4xl px-5 py-16 text-center md:px-10 md:py-20">
          <p className="eyebrow text-light-blue">{t.beyond.eyebrow}</p>
          <p className="mt-5 text-xl leading-relaxed md:text-[1.75rem] md:leading-snug">
            {t.beyond.text}
          </p>
        </Reveal>
      </div>
      <TriWave flip />
    </section>
  );
}
