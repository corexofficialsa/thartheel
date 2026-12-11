import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LogoFull } from "@/components/brand/logo-mark";
import { FinancialSummary } from "@/components/finance/financial-summary";
import { PrintButton } from "@/components/finance/print-button";
import { resolvePeriod } from "@/lib/finance/period";
import { isActiveShareToken } from "@/lib/finance/share-link";

// View-only financial summary opened from a secret link, no login. Finance
// or admin can replace or turn off the link from the Summary page.
export const metadata: Metadata = {
  title: "Financial summary",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default async function SharedSummaryPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ months?: string; from?: string; to?: string }>;
}) {
  const { token } = await params;
  if (!(await isActiveShareToken(token))) notFound();
  const period = resolvePeriod(await searchParams);

  return (
    <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <LogoFull className="w-28" />
          <div>
            <h1 className="font-heading text-2xl">Financial summary</h1>
            <p className="text-sm text-muted-foreground">{period.label} · view only</p>
          </div>
        </div>
        <div className="print:hidden">
          <PrintButton />
        </div>
      </header>
      <FinancialSummary period={period} basePath={`/summary/${token}`} serviceAccess />
    </main>
  );
}
