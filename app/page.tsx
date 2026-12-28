import { MarketingNav } from "@/components/marketing/marketing-nav";
import { HeroSection } from "@/components/marketing/hero-section";
import { AboutSection } from "@/components/marketing/about-section";
import { GoalsSection } from "@/components/marketing/goals-section";
import { PathSection } from "@/components/marketing/path-section";
import { ProgramsSection } from "@/components/marketing/programs-section";
import { TeachingSection } from "@/components/marketing/teaching-section";
import { FeaturesSection } from "@/components/marketing/features-section";
import { ValuesSection } from "@/components/marketing/values-section";
import { RoadmapSection } from "@/components/marketing/roadmap-section";
import { HowItWorksSection } from "@/components/marketing/how-it-works-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { CtaSection } from "@/components/marketing/cta-section";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { BackToTop } from "@/components/site/back-to-top";
import { FloatingContact } from "@/components/site/floating-contact";
import { ScrollProgress } from "@/components/site/scroll-progress";

// Home page. Content follows the official brochure and Brand Guide: only
// true facts, and anything not started is marked "planned".
export default function HomePage() {
  return (
    <div className="flex min-h-svh flex-col">
      <ScrollProgress />
      <MarketingNav />
      <main id="main" className="flex-1">
        <HeroSection />
        <AboutSection />
        <GoalsSection />
        <PathSection />
        <ProgramsSection />
        <TeachingSection />
        <FeaturesSection />
        <ValuesSection />
        <RoadmapSection />
        <HowItWorksSection />
        <FaqSection />
        <CtaSection />
      </main>
      <MarketingFooter />
      <BackToTop />
      <FloatingContact />
    </div>
  );
}
