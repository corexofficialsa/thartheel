import type { Metadata } from "next";
import { BeyondSection } from "@/components/marketing/beyond-section";
import { PageHero, RoadmapArt } from "@/components/marketing/page-hero";
import { RoadmapSection } from "@/components/marketing/roadmap-section";
import { getCopy } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "Where Mirqath Quran Academy is now (pilot halqas) and what is planned: age groups, Hifz and scholarships, and the GCC.",
};

export default async function RoadmapPage() {
  const t = await getCopy();
  return (
    <>
      <PageHero
        eyebrow={t.roadmap.eyebrow}
        title={t.roadmap.title}
        intro={t.roadmap.pageIntro}
        art={<RoadmapArt now={t.roadmap.now} planned={t.roadmap.planned} />}
      />
      <RoadmapSection showHeading={false} />
      <BeyondSection />
    </>
  );
}
