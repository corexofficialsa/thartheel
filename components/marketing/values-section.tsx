import { Eyebrow } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

const VALUES = [
  { title: "Quality before quantity", text: "A few learners, taught well." },
  { title: "Amanah", text: "Teaching the Qur'an is a trust." },
  { title: "Accountability", text: "Regular visits and reports." },
  { title: "Individual attention", text: "Every learner is heard." },
  { title: "Qualified mentorship", text: "Teachers with a valid Ijazah." },
  { title: "Transparency", text: "Progress you can see." },
];

export function ValuesSection() {
  return (
    <section id="values" className="scroll-mt-20 bg-pale-blue/70 dark:bg-secondary/40">
      <div className="mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
      <Reveal className="max-w-2xl">
        <Eyebrow>Our values</Eyebrow>
        <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Growing with responsibility</h2>
      </Reveal>
      <ul className="mt-12 grid border-t border-light-blue grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]">
        {VALUES.map((value, i) => (
          <Reveal as="li" key={value.title} delay={(i % 3) * 0.06} className="border-b border-light-blue py-7 sm:pr-8">
            <h3 className="text-xl font-semibold">{value.title}</h3>
            <p className="mt-1 text-muted-foreground">{value.text}</p>
          </Reveal>
        ))}
      </ul>
      </div>
    </section>
  );
}
