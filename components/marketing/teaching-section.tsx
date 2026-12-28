import { Award, ChartNoAxesColumnIncreasing, ClipboardList, Laptop, ScrollText, UsersRound } from "lucide-react";
import { Eyebrow } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

const ITEMS = [
  { icon: UsersRound, title: "Small halqas", text: "At most 6 learners, so everyone is heard and corrected." },
  { icon: ScrollText, title: "Qualified mentors", text: "Every teacher must hold a valid Ijazah." },
  { icon: Laptop, title: "Online classes", text: "Four days a week, Sunday to Wednesday, from anywhere." },
  { icon: ChartNoAxesColumnIncreasing, title: "Progress you can see", text: "Daily records, weekly quizzes, monthly and term tests." },
  { icon: Award, title: "Official certificate", text: "A course certificate on completion." },
  { icon: ClipboardList, title: "Accountable team", text: "Regular halqa visits and reports." },
];

export function TeachingSection() {
  return (
    <section id="teaching" className="scroll-mt-20 bg-pale-blue/70 dark:bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-10 md:py-24">
        <Reveal className="md:sticky md:top-24 md:self-start">
          <Eyebrow>How we teach</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Taught well, by people who are accountable</h2>
          <p className="mt-4 max-w-[40ch] text-muted-foreground">Small groups, qualified mentors and records you can check.</p>
        </Reveal>

        <ul className="grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]">
          {ITEMS.map((item, i) => (
            <Reveal as="li" key={item.title} delay={(i % 2) * 0.06} className="rounded-xl bg-background p-6 dark:bg-card">
              <item.icon className="size-6 text-highlight" strokeWidth={1.5} />
              <h3 className="mt-5 text-lg font-semibold">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
