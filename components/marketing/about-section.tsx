import { Laptop, MapPin, UsersRound } from "lucide-react";
import { Eyebrow } from "@/components/brand/brand-elements";
import { RUN_BY } from "@/lib/site";
import { Reveal } from "./reveal";

const FACTS = [
  { icon: MapPin, label: "Based in Riyadh", text: "Riyadh, Saudi Arabia" },
  { icon: Laptop, label: "Online classes", text: "Sunday to Wednesday" },
  { icon: UsersRound, label: "Run by", text: RUN_BY.replace("Run by the ", "The ") },
];

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-20 bg-pale-blue/70 dark:bg-secondary/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:gap-16 md:px-10 md:py-24">
        <Reveal>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">A Qur&apos;an education initiative in Riyadh</h2>
          <p className="mt-5 max-w-[56ch] leading-relaxed text-muted-foreground">
            Mirqath Quran Academy gives learners structured, hands-on training in correct recitation. Learners are
            taught in small groups by qualified teachers, one clear step after another.
          </p>
        </Reveal>

        <Reveal delay={0.08}>
          <Eyebrow>What we offer</Eyebrow>
          <p className="mt-4 text-xl leading-relaxed font-medium md:text-2xl">
            Khatm and Hifz under qualified mentors, alongside existing Qur&apos;an study initiatives.
          </p>
          <dl className="mt-8 grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,9rem),1fr))]">
            {FACTS.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-background/80 p-4 dark:bg-card">
                <fact.icon className="size-5 text-highlight" strokeWidth={1.5} />
                <dt className="mt-3 text-xs font-semibold tracking-[0.08em] text-muted-foreground uppercase">{fact.label}</dt>
                <dd className="mt-1 text-sm font-medium">{fact.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
