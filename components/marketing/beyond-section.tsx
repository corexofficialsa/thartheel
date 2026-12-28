import { HalfSymbol, TriWave } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

export function BeyondSection() {
  return (
    <section>
      <TriWave />
      <div className="relative overflow-hidden bg-navy text-white">
        <HalfSymbol side="left" />
        <Reveal className="relative mx-auto max-w-4xl px-5 py-16 text-center md:px-10 md:py-20">
          <p className="eyebrow text-light-blue">Beyond the academy</p>
          <p className="mt-5 text-xl leading-relaxed md:text-[1.75rem] md:leading-snug">
            Mirqath aims to grow beyond classrooms into an institution that fully supports work in Qur&apos;an
            recitation, Tajweed and memorization, and steps in where the need is seen.
          </p>
        </Reveal>
      </div>
      <TriWave flip />
    </section>
  );
}
