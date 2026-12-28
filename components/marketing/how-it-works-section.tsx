import { Eyebrow } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

const STEPS = [
  {
    step: "01",
    title: "Register",
    description: "Choose student or teacher and fill in your details. Students also record a short recitation of an ayah.",
  },
  {
    step: "02",
    title: "Admin review",
    description: "An admin reviews every registration before approving it — usually within a day or two.",
  },
  {
    step: "03",
    title: "Start learning",
    description: "Log in, get placed in a classroom, and join your first live class.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-pale-blue/70 dark:bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
      <Reveal className="max-w-2xl">
        <Eyebrow>Getting started</Eyebrow>
        <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">
          Getting started takes minutes
        </h2>
      </Reveal>

      <div className="mt-14 grid gap-10 grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]">
        {STEPS.map((item, i) => (
          <Reveal key={item.step} delay={i * 0.1} className="relative border-t-2 border-light-blue pt-6">
            <span className="text-sm font-semibold text-highlight tabular-nums">{item.step}</span>
            <h3 className="mt-3 text-2xl font-semibold">{item.title}</h3>
            <p className="mt-2 max-w-[36ch] text-sm leading-relaxed text-muted-foreground">{item.description}</p>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  );
}
