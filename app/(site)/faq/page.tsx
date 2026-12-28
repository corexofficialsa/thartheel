import type { Metadata } from "next";
import { FaqSection } from "@/components/marketing/faq-section";
import { PageHero } from "@/components/marketing/page-hero";
import { FAQ_UPDATED, formatLongDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Questions",
  description: "Answers about registration, fees, class times, homework and the student portal at Mirqath Quran Academy.",
};

export default function FaqPage() {
  return (
    <>
      <PageHero tone="white" eyebrow="Questions" title="Frequently asked" intro={`Last updated ${formatLongDate(FAQ_UPDATED)}.`} />
      <FaqSection showHeading={false} />
    </>
  );
}
