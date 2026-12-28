import type { Metadata } from "next";
import { PageHero } from "@/components/marketing/page-hero";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Mirqath Quran Academy in Riyadh: phone, email and registration for students, parents, sponsors and partners.",
};

// The contact details themselves are in "Work with us", which closes every
// page of the site, so this page is just its introduction.
export default function ContactPage() {
  return (
    <PageHero
      eyebrow="Contact"
      title="Work with us"
      intro="We welcome learners, parents, sponsors and Qur'anic initiatives. Call, email, or register below."
    />
  );
}
