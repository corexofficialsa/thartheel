import { MarketingNav } from "@/components/marketing/marketing-nav";
import { CtaSection } from "@/components/marketing/cta-section";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { BackToTop } from "@/components/site/back-to-top";
import { FloatingContact } from "@/components/site/floating-contact";
import { ScrollProgress } from "@/components/site/scroll-progress";

// Shared frame for the public website: every page ends with "Work with us"
// (contacts and registration) running into the navy footer.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-svh flex-col">
      <ScrollProgress />
      <MarketingNav />
      <main id="main" className="flex-1">
        {children}
      </main>
      <CtaSection />
      <MarketingFooter />
      <BackToTop />
      <FloatingContact />
    </div>
  );
}
