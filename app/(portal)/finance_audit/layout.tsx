import type { Metadata } from "next";
import { PortalLayout } from "@/components/app-shell/portal-layout";

// Private portal: keep it out of search engines.
export const metadata: Metadata = { robots: { index: false, follow: false } };

// Finance Audit: view-only access to the financial summary.
export default function FinanceAuditLayout({ children }: { children: React.ReactNode }) {
  return <PortalLayout role="finance_audit">{children}</PortalLayout>;
}
