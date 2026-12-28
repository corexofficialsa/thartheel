import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";
import { getCopy } from "@/lib/i18n/server";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mirqath Quran Academy in Riyadh: phone, email and registration for students, parents, sponsors and partners.",
};

// The contact details themselves are in "Work with us", which closes every
// page of the site, so this page is just its introduction.
export default async function ContactPage() {
  const t = await getCopy();
  return (
    <PageHero
      eyebrow={t.pages.contactEyebrow}
      title={t.pages.contactTitle}
      intro={t.pages.contactIntro}
    />
  );
}
