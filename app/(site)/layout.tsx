import { LangProvider } from "@/components/i18n/lang-provider";
import { getLang } from "@/lib/i18n/server";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { CtaSection } from "@/components/marketing/cta-section";
import { MarketingFooter } from "@/components/marketing/marketing-footer";
import { BackToTop } from "@/components/site/back-to-top";
import { FloatingContact } from "@/components/site/floating-contact";
import { ScrollProgress } from "@/components/site/scroll-progress";

// Shared frame for the public website: every page ends with "Work with us"
// (contacts and registration) running into the navy footer.
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const lang = await getLang();
  return (
    <LangProvider lang={lang}>
    <div lang={lang} className="flex min-h-svh flex-col">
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
    </LangProvider>
  );
}
