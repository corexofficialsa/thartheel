import type { Metadata } from "next";
import { AboutSection } from "@/components/marketing/about-section";
import { BeyondSection } from "@/components/marketing/beyond-section";
import { HeroArch } from "@/components/marketing/hero-arch";
import { PageHero } from "@/components/marketing/page-hero";
import { PathSection } from "@/components/marketing/path-section";
import { ValuesSection } from "@/components/marketing/values-section";
import { getCopy } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "About",
  description:
    "Mirqath Quran Academy: a Qur'an education initiative in Riyadh, run by the RICC Youth Wing. Our vision, mission and values.",
};

export default async function AboutPage() {
  const t = await getCopy();
  return (
    <>
      <PageHero
        eyebrow={t.pages.aboutEyebrow}
        title="Mirqath Quran Academy"
        intro={t.pages.aboutIntro}
        art={<HeroArch />}
      />
      <AboutSection />
      <PathSection />
      <ValuesSection />
      <BeyondSection />
    </>
  );
}
