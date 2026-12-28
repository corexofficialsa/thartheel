import type { Metadata } from "next";
import { GoalsSection } from "@/components/marketing/goals-section";
import { PageHero, StepsArt } from "@/components/marketing/page-hero";
import { LevelsDetail } from "@/components/marketing/levels-detail";
import { ProgramsSection } from "@/components/marketing/programs-section";

export const metadata: Metadata = {
  title: "Levels",
  description: "Three levels at Mirqath Quran Academy: Foundation, Accuracy with fluency, and the Advanced paths of Khatm and Hifz.",
};

export default function LevelsPage() {
  return (
    <>
      <PageHero
        tone="navy"
        eyebrow="Levels"
        title="Three levels, one clear path"
        intro="Every learner starts at the right level and moves up one step at a time. Admissions are open for Level 1; the other levels open in future sessions."
        art={<StepsArt />}
      />
      <ProgramsSection showHeading={false} />
      <LevelsDetail />
      <GoalsSection />
    </>
  );
}
