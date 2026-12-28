import { Eyebrow } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

const GOALS = [
  { title: "Makhraj", text: "The exact point where each letter is formed." },
  { title: "Tajweed", text: "The rules that give every letter its due." },
  { title: "Recitation", text: "Reading aloud, corrected by a mentor." },
  { title: "Khatm", text: "All 30 juz, recited with correct Tajweed." },
  { title: "Hifz", text: "Memorization with daily revision.", planned: true },
];

export function GoalsSection() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
      <Reveal className="max-w-2xl">
        <Eyebrow>What learners work toward</Eyebrow>
        <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Five goals, in order</h2>
      </Reveal>

      <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border grid-cols-[repeat(auto-fit,minmax(min(100%,11rem),1fr))]">
        {GOALS.map((goal, i) => (
          <Reveal as="li" key={goal.title} delay={i * 0.06} className="flex flex-col bg-background p-6">
              <span className="text-sm font-semibold text-highlight tabular-nums">0{i + 1}</span>
              <h3 className="mt-6 flex flex-wrap items-center gap-2 text-xl font-semibold">
                {goal.title}
                {goal.planned && (
                  <span className="rounded-sm border border-highlight/40 px-1.5 py-0.5 text-[0.65rem] font-semibold tracking-[0.1em] text-highlight uppercase">
                    Planned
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
