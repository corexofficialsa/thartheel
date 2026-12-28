import { Eyebrow, HalfSymbol } from "@/components/brand/brand-elements";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

const PHASES = [
  { phase: "Phase 1", status: "Now", title: "Pilot execution", text: "Two halqas with a small first batch, before we scale." },
  { phase: "Phase 2", status: "Planned", title: "Age-group expansion", text: "Juniors (ages 9–15) and Kids (ages 3–8)." },
  { phase: "Phase 3", status: "Planned", title: "Hifz and scholarships", text: "Wider Hifz pathways and sponsored scholarships." },
  { phase: "Phase 4", status: "Planned", title: "GCC expansion", text: "Online learning for Malayali communities in the GCC." },
];

export function RoadmapSection() {
  return (
    <section id="roadmap" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
        <Reveal className="max-w-2xl">
          <Eyebrow>Roadmap</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Starting small, on purpose</h2>
          <p className="mt-4 max-w-[56ch] text-muted-foreground">
            We are in the first phase now. The later phases are planned and have not started yet.
          </p>
        </Reveal>

        <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute top-[0.6rem] right-0 left-0 hidden h-px bg-border md:block" />
          {PHASES.map((p, i) => {
            const now = p.status === "Now";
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
                      "rounded-sm px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.1em] uppercase",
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

      <div className="relative overflow-hidden bg-navy text-white">
        <HalfSymbol side="left" />
        <Reveal className="relative mx-auto max-w-4xl px-4 py-16 text-center md:px-6 md:py-20">
          <p className="eyebrow text-light-blue">Beyond the academy</p>
          <p className="mt-5 text-xl leading-relaxed md:text-[1.75rem] md:leading-snug">
            Mirqath aims to grow beyond classrooms into an institution that fully supports work in Qur&apos;an
            recitation, Tajweed and memorization, and steps in where the need is seen.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
