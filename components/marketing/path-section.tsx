"use client";

import { ClipboardCheck, Ear, ListOrdered, ScrollText } from "lucide-react";
import { DisplayText } from "@/components/brand/display-text";
import { Eyebrow, HalfSymbol, TriWave } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";
import { useCopy } from "@/components/i18n/lang-provider";

const ICONS = [ScrollText, Ear, ListOrdered, ClipboardCheck];


export function PathSection() {
  const t = useCopy();
  const PILLARS = t.path.pillars.map((p, i) => ({ ...p, icon: ICONS[i] }));
  return (
    <section id="path" className="relative scroll-mt-20">
      <TriWave />
      <div className="relative overflow-hidden bg-navy text-white">
        <HalfSymbol />
        <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-24">
          <Reveal className="max-w-2xl">
            <Eyebrow onDark>{t.path.eyebrow}</Eyebrow>
            <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]"><DisplayText>{t.path.title}</DisplayText></h2>
          </Reveal>

          <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-14">
            <Reveal>
              <p className="text-xs font-semibold tracking-[0.06em] text-light-blue uppercase">{t.path.visionLabel}</p>
              <p className="mt-3 text-xl leading-relaxed md:text-2xl">
                {t.path.vision}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <p className="text-xs font-semibold tracking-[0.06em] text-light-blue uppercase">{t.path.missionLabel}</p>
              <p className="mt-3 text-xl leading-relaxed md:text-2xl">
                {t.path.mission}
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
      <TriWave flip />
    </section>
  );
}
