import type { Metadata } from "next";
import { BeyondSection } from "@/components/marketing/beyond-section";
import { PageHero, RoadmapArt } from "@/components/marketing/page-hero";
import { RoadmapSection } from "@/components/marketing/roadmap-section";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Where Mirqath Quran Academy is now (pilot halqas) and what is planned: age groups, Hifz and scholarships, and the GCC.",
};

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        eyebrow="Roadmap"
        title="Starting small, on purpose"
        intro="We are in the first phase now: two halqas with a small first batch. The later phases are planned and have not started yet."
        art={<RoadmapArt />}
      />
      <RoadmapSection showHeading={false} />
      <BeyondSection />
    </>
  );
}
