"use client";

import Link from "next/link";
import { DisplayText } from "@/components/brand/display-text";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { levelsFor, program, statusOf } from "@/lib/marketing/levels";
import { cn } from "@/lib/utils";
import { LevelArch, ProgramName, StatusTag } from "./level-parts";
import { Reveal } from "./reveal";
import { useCopy, useLang } from "@/components/i18n/lang-provider";

// All three levels in full, one after another, on the Levels page. Each has
// an id (#foundation, #intermediate, #advanced) so the cards can link to it.
export function LevelsDetail() {
  const t = useCopy();
  const LEVELS = levelsFor(useLang());
  return (
    <>
      {LEVELS.map((lvl, i) => {
        const open = lvl.programKey ? program(lvl.programKey).open : false;
        return (
          <section
            key={lvl.slug}
            id={lvl.slug}
            className={cn("scroll-mt-16", i % 2 === 0 ? "bg-background" : "bg-pale-blue/70 dark:bg-secondary/40")}
          >
            <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.75fr_1.25fr] md:gap-16 md:px-10 md:py-24">
              <Reveal className="md:sticky md:top-24 md:self-start">
                <LevelArch number={lvl.number} className="size-16 text-3xl" />
                <p className="eyebrow mt-6 text-highlight">
                  {t.levels.levelWord} {lvl.number} · {lvl.level}
                </p>
                <h2 className="mt-3 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]"><DisplayText>{lvl.title}</DisplayText></h2>
                <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted-foreground">{lvl.summary}</p>
                {lvl.programKey && (
                  <div className="mt-6 space-y-3">
                    <ProgramName programKey={lvl.programKey} />
                    <StatusTag status={statusOf(lvl.programKey)} />
                  </div>
                )}
                {open && (
                  <Button size="lg" className="mt-8 h-12 rounded-xl px-6 text-base" nativeButton={false} render={<Link href="/register/student" />}>
                    {t.levels.registerForLevel} <ArrowRight className="size-4" />
                  </Button>
                )}
              </Reveal>

              {lvl.details && (
                <ol className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-px self-start overflow-hidden rounded-2xl border border-border bg-border">
                  {lvl.details.map((d, n) => (
                    <Reveal as="li" key={d.title} delay={(n % 2) * 0.06} className="bg-background p-6 md:p-7">
                      <span className="text-sm font-semibold text-highlight tabular-nums">{String(n + 1).padStart(2, "0")}</span>
                      <h3 className="mt-4 text-xl font-semibold">{d.title}</h3>
                      {d.text && <p className="mt-1.5 leading-relaxed text-muted-foreground">{d.text}</p>}
                    </Reveal>
                  ))}
                </ol>
              )}

              {lvl.paths && (
                <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,18rem),1fr))] gap-5 self-start">
                  {lvl.paths.map((path, n) => (
                    <Reveal
                      key={path.title}
                      delay={n * 0.08}
                      className="@container relative overflow-hidden rounded-2xl bg-background p-8 dark:bg-card"
                    >
                      <span aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full border border-light-blue" />
                      <h3 className="font-display text-3xl"><DisplayText>{path.title}</DisplayText></h3>
                      <p className="mt-4 max-w-[44ch] leading-relaxed text-muted-foreground">{path.text}</p>
                      <div className="mt-8 flex flex-col gap-3 @md:flex-row @md:items-center @md:justify-between">
                        <ProgramName programKey={path.programKey} />
                        <StatusTag status={statusOf(path.programKey, path.planned)} />
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}
