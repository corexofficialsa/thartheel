"use client";

import { Eyebrow } from "@/components/brand/brand-elements";
import { DisplayText } from "@/components/brand/display-text";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";
import { useCopy } from "@/components/i18n/lang-provider";


export function RoadmapSection({ showHeading = true }: { showHeading?: boolean }) {
  const t = useCopy();
  const PHASES = t.roadmap.phases.map((p, i) => ({
    ...p,
    phase: `${t.roadmap.phaseWord} ${i + 1}`,
    now: i === 0,
    status: i === 0 ? t.roadmap.now : t.roadmap.planned,
  }));
  return (
    <section id="roadmap" className="scroll-mt-20">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
        {showHeading && (
        <Reveal className="max-w-2xl">
          <Eyebrow>{t.roadmap.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]"><DisplayText>{t.roadmap.title}</DisplayText></h2>
          <p className="mt-4 max-w-[56ch] text-muted-foreground">
            {t.roadmap.intro}
          </p>
        </Reveal>
        )}

        <ol className={`relative ${showHeading ? "mt-12" : ""} grid gap-8 md:grid-cols-4 md:gap-6`}>
          <span aria-hidden className="absolute top-[0.6rem] right-0 left-0 hidden h-px bg-border md:block" />
          {PHASES.map((p, i) => {
            const now = p.now;
            return (
              <Reveal as="li" key={p.phase} delay={i * 0.08} className="relative border-l border-border pl-6 md:border-l-0 md:pl-0">
                <span
                  aria-hidden
                  className={cn(
                    "absolute top-1 -left-[0.4rem] size-3 rounded-full border-2 md:static md:block",
                    now ? "border-highlight bg-highlight" : "border-light-blue bg-background",
                  )}
                />
                <p className="mt-0 flex items-center gap-2 md:mt-5">
                  <span className="text-sm font-semibold">{p.phase}</span>
                  <span
                    className={cn(
                      "rounded-sm px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.06em] uppercase",
                      now ? "bg-highlight text-white dark:text-navy" : "border border-highlight/40 text-highlight",
                    )}
                  >
                    {p.status}
                  </span>
                </p>
                <h3 className="mt-3 text-xl font-semibold">{p.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </Reveal>
            );
          })}
        </ol>
      </div>

    </section>
  );
}
