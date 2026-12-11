import type { Metadata } from "next";
import { FeesSection } from "@/components/finance/fees-section";
import { PrintButton } from "@/components/finance/print-button";
import { PrintHeader } from "@/components/finance/print-header";
import { PageHeader } from "@/components/portal/page-header";
import { requireRole } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Fees" };

// Admin sees fees read-only; finance records payments.
export default async function AdminFeesPage() {
  await requireRole("admin");
  return (
    <div className="space-y-6">
      <PrintHeader title="Fees" />
      <PageHeader
        title="Fees"
        description="What each student has paid and still owes. View only; finance records payments."
        actions={<PrintButton />}
        className="print:hidden"
      />
      <FeesSection readOnly />
    </div>
  );
}
