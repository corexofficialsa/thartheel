import type { Metadata } from "next";
import { AboutSection } from "@/components/marketing/about-section";
import { BeyondSection } from "@/components/marketing/beyond-section";
import { HeroArch } from "@/components/marketing/hero-arch";
import { PageHero } from "@/components/marketing/page-hero";
import { PathSection } from "@/components/marketing/path-section";
import { ValuesSection } from "@/components/marketing/values-section";
import { RUN_BY } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mirqath Quran Academy: a Qur'an education initiative in Riyadh, run by the RICC Youth Wing. Our vision, mission and values.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Mirqath Quran Academy"
        intro={`A Qur'an education initiative giving learners structured, hands-on training in correct recitation. ${RUN_BY}.`}
        art={<HeroArch />}
      />
      <AboutSection />
      <PathSection />
      <ValuesSection />
      <BeyondSection />
    </>
  );
}
