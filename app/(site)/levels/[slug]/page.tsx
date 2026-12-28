import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Eyebrow } from "@/components/brand/brand-elements";
import { LevelArch, ProgramName, StatusTag } from "@/components/marketing/level-parts";
import { PageHero } from "@/components/marketing/page-hero";
import { Reveal } from "@/components/marketing/reveal";
import { Button } from "@/components/ui/button";
import { LEVELS, levelBySlug, program, statusOf } from "@/lib/marketing/levels";

export const dynamicParams = false;

export function generateStaticParams() {
  return LEVELS.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const lvl = levelBySlug((await params).slug);
  if (!lvl) return {};
  return {
    title: `Level ${lvl.number}: ${lvl.title}`,
    description: `Level ${lvl.number} (${lvl.level}) at Mirqath Quran Academy: ${lvl.summary}`,
  };
}

// Each level opens differently: Foundation on pale blue, Intermediate on
// white, Advanced on navy.
const TONES = { foundation: "pale", intermediate: "white", advanced: "navy" } as const;

export default async function LevelPage({ params }: { params: Promise<{ slug: string }> }) {
  const lvl = levelBySlug((await params).slug);
  if (!lvl) notFound();

  const i = LEVELS.indexOf(lvl);
  const prev = LEVELS[i - 1];
  const next = LEVELS[i + 1];
  const tone = TONES[lvl.slug];
  const onDark = tone === "navy";
  const open = lvl.programKey ? program(lvl.programKey).open : false;

  return (
    <>
      <PageHero
        tone={tone}
        eyebrow={`Level ${lvl.number} · ${lvl.level}`}
        title={lvl.title}
        intro={lvl.summary}
        art={
          <div aria-hidden className="relative mx-auto flex aspect-[4/5] w-full max-w-[18rem] items-center justify-center">
            <span
              className={`absolute inset-0 rounded-t-full ${onDark ? "border border-light-blue/40" : "bg-navy"}`}
            />
            <span className={`relative font-display text-[9rem] leading-none ${onDark ? "text-light-blue" : "text-white"}`}>
              {lvl.number}
            </span>
          </div>
        }
      >
        <div className="flex flex-wrap items-center gap-4">
          {lvl.programKey && <ProgramName programKey={lvl.programKey} onDark={onDark} />}
          {lvl.programKey && <StatusTag status={statusOf(lvl.programKey)} onDark={onDark} />}
          {open && (
            <Button size="lg" className="h-12 rounded-xl px-6 text-base" nativeButton={false} render={<Link href="/register/student" />}>
              Register for this level <ArrowRight className="size-4" />
            </Button>
          )}
        </div>
      </PageHero>

      {lvl.details && (
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <Reveal className="max-w-2xl">
            <Eyebrow>What this level covers</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Step by step</h2>
          </Reveal>
          <ol className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,17rem),1fr))] gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {lvl.details.map((d, n) => (
              <Reveal as="li" key={d.title} delay={(n % 3) * 0.06} className="bg-background p-7">
                <span className="text-sm font-semibold text-highlight tabular-nums">{String(n + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 text-xl font-semibold">{d.title}</h3>
                {d.text && <p className="mt-1.5 leading-relaxed text-muted-foreground">{d.text}</p>}
              </Reveal>
            ))}
          </ol>
        </section>
      )}

      {lvl.paths && (
        <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28">
          <Reveal className="max-w-2xl">
            <Eyebrow>Choose a path</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Khatm or Hifz</h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-5">
            {lvl.paths.map((path, n) => (
              <Reveal key={path.title} delay={n * 0.08} className="@container relative overflow-hidden rounded-2xl bg-pale-blue/70 p-8 md:p-10 dark:bg-secondary/40">
                <span aria-hidden className="pointer-events-none absolute -top-20 -right-20 size-56 rounded-t-full border border-light-blue" />
                <h3 className="font-display text-3xl">{path.title}</h3>
                <p className="mt-4 max-w-[44ch] text-lg leading-relaxed text-muted-foreground">{path.text}</p>
                <div className="mt-8 flex flex-col gap-3 @md:flex-row @md:items-center @md:justify-between">
                  <ProgramName programKey={path.programKey} />
                  <StatusTag status={statusOf(path.programKey, path.planned)} />
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      )}

      <nav aria-label="Other levels" className="mx-auto grid max-w-7xl grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-4 px-5 pb-20 md:px-10">
        {prev ? (
          <Link href={`/levels/${prev.slug}`} className="group flex min-h-11 items-center gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-light-blue">
            <ArrowLeft className="size-5 text-highlight transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
            <LevelArch number={prev.number} className="size-11 text-lg" />
            <span>
              <span className="block text-xs text-muted-foreground">Previous level</span>
              <span className="block font-semibold">{prev.title}</span>
            </span>
          </Link>
        ) : (
          <Link href="/levels" className="group flex min-h-11 items-center gap-4 rounded-2xl border border-border p-6 transition-colors hover:border-light-blue">
            <ArrowLeft className="size-5 text-highlight transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
            <span className="font-semibold">All levels</span>
          </Link>
        )}
        {next && (
          <Link href={`/levels/${next.slug}`} className="group flex min-h-11 items-center justify-end gap-4 rounded-2xl border border-border p-6 text-right transition-colors hover:border-light-blue">
            <span>
              <span className="block text-xs text-muted-foreground">Next level</span>
              <span className="block font-semibold">{next.title}</span>
            </span>
            <LevelArch number={next.number} className="size-11 text-lg" />
            <ArrowRight className="size-5 text-highlight transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </Link>
        )}
      </nav>
    </>
  );
}
