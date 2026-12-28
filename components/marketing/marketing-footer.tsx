"use client";

import Link from "next/link";
import { CopyButton } from "@/components/common/copy-button";
import { CONTACT_EMAIL, TERMS_URL } from "@/lib/site";
import { useCopy } from "@/components/i18n/lang-provider";


// Navy footer. On the home page it follows the navy "Work with us" section;
// on other pages it stands on its own.
export function MarketingFooter() {
  const t = useCopy();
  const LINKS = [
    { href: "/about", label: t.nav.about },
    { href: "/levels", label: t.nav.levels },
    { href: "/roadmap", label: t.nav.roadmap },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
    { href: "/register/student", label: t.footer.links.studentRegistration },
    { href: "/register/teacher", label: t.footer.links.teacherRegistration },
    { href: "/login", label: t.nav.login },
    { href: "/login/staff", label: t.footer.links.staffLogin },
    { href: "/privacy", label: t.footer.links.privacy },
  ];
  return (
    <footer className="bg-navy text-light-blue">
      <div className="mx-auto grid max-w-7xl gap-8 border-t border-white/10 px-5 pt-10 pb-24 text-sm md:grid-cols-[1fr_auto] md:px-10 md:pb-10">
        <div className="space-y-2">
          <p className="font-display text-base text-white">Mirqath Quran Academy</p>
          <p>
            {t.runBy} · {t.location}
          </p>
          <p className="flex items-center gap-1">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0">
              {CONTACT_EMAIL}
            </a>
            <CopyButton value={CONTACT_EMAIL} label={t.footer.copyEmail} />
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-0 md:max-w-lg md:gap-y-2 md:justify-end">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0">
              {l.label}
            </Link>
          ))}
          <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0">
            {t.footer.links.terms}
          </a>
        </nav>
        <p className="border-t border-white/10 pt-6 md:col-span-2">
          &copy; {new Date().getFullYear()} Mirqath Quran Academy. {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
