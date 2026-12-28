import { ClipboardCheck, Ear, ListOrdered, ScrollText } from "lucide-react";
import { Eyebrow, HalfSymbol, WaveDivider } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

const PILLARS = [
  { icon: ScrollText, title: "Qualified teachers", text: "Every teacher holds a valid Ijazah." },
  { icon: Ear, title: "Individual attention", text: "Each learner is heard and corrected." },
  { icon: ListOrdered, title: "Scientific sequence", text: "One clear step after another." },
  { icon: ClipboardCheck, title: "Close tracking", text: "Progress recorded every day." },
];

export function PathSection() {
  return (
    <section id="path" className="relative scroll-mt-20">
      <WaveDivider className="text-navy" />
      <div className="relative overflow-hidden bg-navy text-white">
        <HalfSymbol />
        <div className="relative mx-auto max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <Reveal className="max-w-2xl">
            <Eyebrow onDark>The Mirqath Path</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Where we are going, and how</h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.14em] text-light-blue uppercase">Vision</p>
              <p className="mt-3 text-xl leading-relaxed md:text-2xl">
                To become a trusted model for structured, quality Qur&apos;an learning across Saudi Arabia and the wider GCC.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-xs font-semibold tracking-[0.14em] text-light-blue uppercase">Mission</p>
              <p className="mt-3 text-xl leading-relaxed md:text-2xl">
                To help learners excel in Makhraj, Tajweed, recitation, Khatm and Hifz, guided by qualified teachers.
              </p>
            </Reveal>
          </div>

          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-white/10 grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))]">
            {PILLARS.map((pillar, i) => (
              <Reveal as="li" key={pillar.title} delay={i * 0.06} className="bg-navy p-6">
                <pillar.icon className="size-6 text-light-blue" strokeWidth={1.5} />
                <h3 className="mt-5 text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-light-blue">{pillar.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <WaveDivider flip className="text-navy" />
    </section>
  );
}
