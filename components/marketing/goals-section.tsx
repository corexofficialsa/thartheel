"use client";

import { Eyebrow } from "@/components/brand/brand-elements";
import { DisplayText } from "@/components/brand/display-text";
import { Reveal } from "./reveal";
import { useCopy } from "@/components/i18n/lang-provider";


export function GoalsSection() {
  const t = useCopy();
  const GOALS = t.goals.items;
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
      <Reveal className="max-w-2xl">
        <Eyebrow>{t.goals.eyebrow}</Eyebrow>
        <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]"><DisplayText>{t.goals.title}</DisplayText></h2>
      </Reveal>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))]">
        {GOALS.map((goal, i) => (
          <Reveal as="li" key={goal.title} delay={i * 0.06} className="flex flex-col bg-background p-6">
              <span className="text-sm font-semibold text-highlight tabular-nums">0{i + 1}</span>
              <h3 className="mt-6 flex flex-wrap items-center gap-2 text-xl font-semibold">
                {goal.title}
                {"planned" in goal && goal.planned && (
                  <span className="rounded-sm border border-highlight/40 px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.06em] text-highlight uppercase">
                    {t.goals.planned}
                  </span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{goal.text}</p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
