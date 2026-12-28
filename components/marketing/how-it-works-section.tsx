"use client";

import { Eyebrow } from "@/components/brand/brand-elements";
import { DisplayText } from "@/components/brand/display-text";
import { Reveal } from "./reveal";
import { useCopy } from "@/components/i18n/lang-provider";


export function HowItWorksSection() {
  const t = useCopy();
  const STEPS = t.steps.items.map((s, i) => ({ step: `0${i + 1}`, title: s.title, description: s.text }));
  return (
    <section className="bg-pale-blue/70 dark:bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
      <Reveal className="max-w-2xl">
        <Eyebrow>{t.steps.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">
          <DisplayText>{t.steps.title}</DisplayText>
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-10 grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]">
        {STEPS.map((item, i) => (
          <Reveal key={item.step} delay={i * 0.1} className="relative border-t-2 border-light-blue pt-6">
            <span className="text-sm font-semibold text-highlight tabular-nums">{item.step}</span>
            <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}
