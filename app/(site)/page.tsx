import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSection } from "@/components/marketing/hero-section";
import { AboutSection } from "@/components/marketing/about-section";
import { GoalsSection } from "@/components/marketing/goals-section";
import { ProgramsSection } from "@/components/marketing/programs-section";
import { PathSection } from "@/components/marketing/path-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";

// Home page: the short version of everything, each part linking on to its
// own page. Content follows the official brochure and Brand Guide.
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <GoalsSection />
      <PathSection />
      <ProgramsSection />
      <HowItWorksSection />
      <nav aria-label="More about the academy" className="mx-auto max-w-7xl px-5 py-16 md:px-10">
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))] gap-px overflow-hidden rounded-2xl border border-border bg-border">
          {[
            { href: "/about", label: "About us", text: "Vision, mission and values" },
            { href: "/how-we-teach", label: "How we teach", text: "Small halqas, qualified mentors" },
            { href: "/roadmap", label: "Roadmap", text: "Where we are, and what is planned" },
            { href: "/faq", label: "Questions", text: "Registration, classes and fees" },
          ].map((l) => (
            <li key={l.href} className="bg-background">
              <Link href={l.href} className="group flex h-full items-center justify-between gap-4 p-6 transition-colors hover:bg-pale-blue/60 dark:hover:bg-secondary">
                <span>
                  <span className="block text-lg font-semibold">{l.label}</span>
                  <span className="block text-sm text-muted-foreground">{l.text}</span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-highlight transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
