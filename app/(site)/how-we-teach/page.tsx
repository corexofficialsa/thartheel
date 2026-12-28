import type { Metadata } from "next";
import { FeaturesSection } from "@/components/marketing/features-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { HalqaArt, PageHero } from "@/components/marketing/page-hero";
import { TeachingSection } from "@/components/marketing/teaching-section";

export const metadata: Metadata = {
  title: "How we teach",
  description:
    "Small halqas of at most 6 learners, teachers with a valid Ijazah, online classes Sunday to Wednesday, and progress you can see.",
};

export default function HowWeTeachPage() {
  return (
    <>
      <PageHero
        tone="white"
        eyebrow="How we teach"
        title="Every learner is heard"
        intro="Small halqas, qualified mentors and progress recorded every day. Classes are online, four days a week."
        art={<HalqaArt />}
      />
      <TeachingSection />
      <FeaturesSection />
      <HowItWorksSection />
    </>
  );
}
