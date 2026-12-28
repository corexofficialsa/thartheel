import type { Metadata } from "next";
import { FaqSection } from "@/components/marketing/faq-section";
import { PageHero } from "@/components/marketing/page-hero";
import { getCopy } from "@/lib/i18n/server";
import { FAQ_UPDATED, formatLongDate } from "@/lib/site";

export const metadata: Metadata = {
  title: "Questions",
  description: "Answers about registration, fees, class times, homework and the student portal at Mirqath Quran Academy.",
};

export default async function FaqPage() {
  const t = await getCopy();
  return (
    <>
      <PageHero tone="white" eyebrow={t.faq.eyebrow} title={t.faq.title} intro={`${t.faq.updated} ${formatLongDate(FAQ_UPDATED)}.`} />
      <FaqSection showHeading={false} />
    </>
  );
}
