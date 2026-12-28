import Link from "next/link";
import { CopyButton } from "@/components/common/copy-button";
import { CONTACT_EMAIL, LOCATION, RUN_BY, TERMS_URL } from "@/lib/site";

const LINKS = [
  { href: "/about", label: "About" },
  { href: "/levels", label: "Levels" },
  { href: "/how-we-teach", label: "How we teach" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/register/student", label: "Student registration" },
  { href: "/register/teacher", label: "Teacher registration" },
  { href: "/login", label: "Log in" },
  { href: "/login/staff", label: "Staff log in" },
  { href: "/privacy", label: "Privacy" },
];

// Navy footer. On the home page it follows the navy "Work with us" section;
// on other pages it stands on its own.
export function MarketingFooter() {
  return (
    <footer className="bg-navy text-light-blue">
      <div className="mx-auto grid max-w-7xl gap-8 border-t border-white/10 px-5 pt-10 pb-24 text-sm md:grid-cols-[1fr_auto] md:px-10 md:pb-10">
        <div className="space-y-2">
          <p className="font-display text-base text-white">Mirqath Quran Academy</p>
          <p>
            {RUN_BY} · {LOCATION}
          </p>
          <p className="flex items-center gap-1">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0">
              {CONTACT_EMAIL}
            </a>
            <CopyButton value={CONTACT_EMAIL} label="Copy email address" />
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-0 md:max-w-lg md:gap-y-2 md:justify-end">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0">
              {l.label}
            </Link>
          ))}
          <a href={TERMS_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center transition-colors hover:text-white md:min-h-0">
            Terms &amp; Conditions
          </a>
        </nav>
        <p className="border-t border-white/10 pt-6 md:col-span-2">
          &copy; {new Date().getFullYear()} Mirqath Quran Academy. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
