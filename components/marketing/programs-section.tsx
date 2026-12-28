"use client";

import Link from "next/link";
import { DisplayText } from "@/components/brand/display-text";
import { ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/brand/brand-elements";
import { levelsFor, statusOf } from "@/lib/marketing/levels";
import { LevelArch, StatusTag } from "./level-parts";
import { Reveal } from "./reveal";
import { useCopy, useLang } from "@/components/i18n/lang-provider";

// The three levels as cards, each linking to its full details on /levels.
export function ProgramsSection({ showHeading = true }: { showHeading?: boolean }) {
  const t = useCopy();
  const LEVELS = levelsFor(useLang());
  return (
    <section id="programs" className="mx-auto max-w-7xl scroll-mt-20 px-5 py-20 md:px-10 md:py-28">
      {showHeading && (
        <Reveal className="max-w-2xl">
          <Eyebrow>{t.levels.eyebrow}</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]"><DisplayText>{t.levels.title}</DisplayText></h2>
          <p className="mt-4 max-w-[58ch] text-muted-foreground">{t.levels.intro}</p>
        </Reveal>
      )}

      <ol className={`${showHeading ? "mt-12" : ""} grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-5`}>
        {LEVELS.map((lvl, i) => {
          const statuses = lvl.programKey
            ? [statusOf(lvl.programKey)]
            : (lvl.paths ?? []).map((p) => statusOf(p.programKey, p.planned));
          return (
            <Reveal as="li" key={lvl.slug} delay={i * 0.08} className="@container">
              <Link
                href={`/levels#${lvl.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background p-7 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-light-blue hover:shadow-lifted focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none md:p-8"
              >
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-20 -right-20 size-48 rounded-full border border-light-blue/60 transition-transform duration-500 group-hover:-translate-x-2 group-hover:translate-y-2"
                />
                <LevelArch number={lvl.number} />
                <p className="eyebrow mt-6 text-highlight">
                  {t.levels.levelWord} {lvl.number} · {lvl.level}
                </p>
                <h3 className="mt-2 text-2xl font-semibold">{lvl.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{lvl.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {[...new Set(statuses)].map((s) => (
                    <StatusTag key={s} status={s} />
                  ))}
                </div>
                <span className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-highlight">
                  {t.levels.seeDetails} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
}
