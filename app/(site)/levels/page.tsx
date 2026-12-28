import type { Metadata } from "next";
import { GoalsSection } from "@/components/marketing/goals-section";
import { PageHero, StepsArt } from "@/components/marketing/page-hero";
import { LevelsDetail } from "@/components/marketing/levels-detail";
import { ProgramsSection } from "@/components/marketing/programs-section";
import { getCopy } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Levels",
  description: "Three levels at Mirqath Quran Academy: Foundation, Accuracy with fluency, and the Advanced paths of Khatm and Hifz.",
};

export default async function LevelsPage() {
  const t = await getCopy();
  return (
    <>
      <PageHero
        tone="navy"
        eyebrow={t.levels.eyebrow}
        title={t.levels.title}
        intro={t.levels.intro}
        art={<StepsArt />}
      />
      <ProgramsSection showHeading={false} />
      <LevelsDetail />
      <GoalsSection />
    </>
  );
}
