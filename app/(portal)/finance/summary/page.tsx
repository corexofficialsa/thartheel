import type { Metadata } from "next";
import { FinancialSummary } from "@/components/finance/financial-summary";
import { PrintButton } from "@/components/finance/print-button";
import { PrintHeader } from "@/components/finance/print-header";
import { PageHeader } from "@/components/portal/page-header";
import { requireRole } from "@/lib/auth/session";
import { resolvePeriod } from "@/lib/finance/period";
import { SummaryShareLink } from "@/components/finance/summary-share-link";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Financial summary" };

export default async function FinanceSummaryPage({
  searchParams,
}: {
  searchParams: Promise<{ months?: string; from?: string; to?: string }>;
}) {
  await requireRole("finance");
  const period = resolvePeriod(await searchParams);
  const supabase = await createClient();
  const { data: link } = await supabase.from("summary_share_links").select("token").is("revoked_at", null).maybeSingle();
  const siteUrl = process.env.NEXT_PUBLIC_APP_URL?.startsWith("https://") ? process.env.NEXT_PUBLIC_APP_URL : "https://www.mirqath.com";
  return (
    <div className="space-y-6">
      <PrintHeader title="Financial summary" subtitle={period.label} />
      <PageHeader
        title="Financial summary"
        description={`Income, expenses and balance for ${period.label}.`}
        actions={<PrintButton />}
        className="print:hidden"
      />
      <SummaryShareLink url={link ? `${siteUrl}/summary/${link.token}` : null} />
      <FinancialSummary period={period} basePath="/finance/summary" />
    </div>
  );
}
