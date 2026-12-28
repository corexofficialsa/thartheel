import type { Metadata } from "next";
import { TrendingDown, TrendingUp, Wallet } from "lucide-react";
import { StatCard } from "@/components/portal/stat-card";
import { requireRole } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/portal/page-header";
import { PrintButton } from "@/components/finance/print-button";
import { PrintHeader } from "@/components/finance/print-header";

export const metadata: Metadata = { title: "Finance overview" };

export default async function FinanceHomePage() {
  await requireRole("finance");
  const supabase = await createClient();

  const startOfMonth = new Date();
  startOfMonth.setDate(1);
  startOfMonth.setHours(0, 0, 0, 0);

  const [{ count: feesDue }, { data: records }] = await Promise.all([
    supabase.from("fee_invoices").select("id", { count: "exact", head: true }).eq("status", "due"),
    supabase.from("finance_records").select("type, amount").gte("date", startOfMonth.toISOString().slice(0, 10)),
  ]);

  const income = (records ?? []).filter((r) => r.type === "income").reduce((sum, r) => sum + r.amount, 0);
  const expense = (records ?? []).filter((r) => r.type === "expense").reduce((sum, r) => sum + r.amount, 0);

  return (
    <div className="space-y-6">
      <PrintHeader title="Finance overview" />
      <PageHeader
        title="Finance overview"
        description="Income, expenses, and fee collection at a glance."
        actions={<PrintButton />}
        className="print:hidden"
      />
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,9.5rem),1fr))] gap-3 sm:gap-4">
        <StatCard icon={Wallet} label="Fees due" value={feesDue ?? 0} href="/finance/ledger" />
        <StatCard icon={TrendingUp} label="Income this month" value={`${income.toFixed(0)} SAR`} />
        <StatCard icon={TrendingDown} label="Expenses this month" value={`${expense.toFixed(0)} SAR`} />
      </div>
    </div>
  );
}
