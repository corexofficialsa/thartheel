import type { Metadata } from "next";
import { cookies } from "next/headers";
import { AddRecordForm } from "@/components/finance/add-record-form";
import { DeleteRecordButton } from "@/components/finance/delete-record-button";
import { EnteredBySelector } from "@/components/finance/entered-by-selector";
import { FeesSection } from "@/components/finance/fees-section";
import { SetBudgetForm } from "@/components/finance/set-budget-form";
import { SetSalaryForm } from "@/components/finance/set-salary-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { requireRole } from "@/lib/auth/session";
import { ENTERED_BY_COOKIE, isEnteredBy } from "@/lib/finance/journal";
import { createClient } from "@/lib/supabase/server";
import { deleteBudget, deleteFinanceRecord, deleteSalaryAllocation } from "./actions";
import { PageHeader } from "@/components/portal/page-header";
import { PrintButton } from "@/components/finance/print-button";
import { PrintHeader } from "@/components/finance/print-header";
import { formatDate } from "@/lib/format-date";

export const metadata: Metadata = { title: "Finance" };

const SALARY_CATEGORY_LABEL = {
  staff: "Staff",
  tech_support: "Tech support",
  tech_maintenance: "Tech maintenance",
} as const;

const sar = (n: number) => `${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} SAR`;
const LEDGER_ROWS = 300;

export default async function FinanceLedgerPage() {
  await requireRole("finance");
  const supabase = await createClient();
  const enteredByCookie = (await cookies()).get(ENTERED_BY_COOKIE)?.value;
  const enteredBy = isEnteredBy(enteredByCookie) ? enteredByCookie : null;

  const [{ data: records }, { data: totalsRows }, { data: staff }, { data: budgets }, { data: allocations }] =
    await Promise.all([
      supabase
        .from("finance_records")
        .select("id, type, category, amount, description, date, reference, entered_by, source")
        .order("date", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(LEDGER_ROWS),
      // Totals cover the whole ledger, not just the rows listed.
      supabase.from("finance_records").select("type, amount"),
      supabase.from("profiles").select("id, name, role").in("role", ["teacher", "admin"]).eq("status", "active"),
      supabase.from("budgets").select("id, period, category, limit_amount"),
      supabase
        .from("salary_allocations")
        .select("id, profile_id, role, category, payee, amount, period, paid_on")
        .order("period", { ascending: false }),
    ]);

  const totalCredit = (totalsRows ?? []).filter((r) => r.type === "income").reduce((s, r) => s + Number(r.amount), 0);
  const totalDebit = (totalsRows ?? []).filter((r) => r.type === "expense").reduce((s, r) => s + Number(r.amount), 0);
  const balance = totalCredit - totalDebit;

  const spentByPeriodCategory = new Map<string, number>();
  for (const record of records ?? []) {
    if (record.type !== "expense") continue;
    const key = `${record.date.slice(0, 7)}:${record.category}`;
    spentByPeriodCategory.set(key, (spentByPeriodCategory.get(key) ?? 0) + Number(record.amount));
  }
  const staffNameById = new Map((staff ?? []).map((s) => [s.id, s.name]));

  return (
    <div className="space-y-6">
      <PrintHeader title="Finance — ledger" />
      <PageHeader
        title="Finance"
        description="Ledger, fees, budgets and salaries. Print shows the tab you're on."
        actions={<PrintButton />}
        className="print:hidden"
      />
      <EnteredBySelector current={enteredBy} />

      <Tabs defaultValue="ledger">
        <TabsList>
          <TabsTrigger value="ledger">Ledger</TabsTrigger>
          <TabsTrigger value="fees">Fees</TabsTrigger>
          <TabsTrigger value="budgets">Budgets</TabsTrigger>
          <TabsTrigger value="salaries">Salaries</TabsTrigger>
        </TabsList>

        <TabsContent value="ledger" className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">Total credit (money in)</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-emerald-600 dark:text-emerald-400">{sar(totalCredit)}</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">Total debit (money out)</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-destructive">{sar(totalDebit)}</p>
            </div>
            <div className="rounded-xl border bg-card p-4">
              <p className="text-xs text-muted-foreground">Balance</p>
              <p className="mt-1 text-xl font-semibold tabular-nums">{sar(balance)}</p>
            </div>
          </div>

          <Card className="print:hidden">
            <CardHeader>
              <CardTitle>Add journal entry</CardTitle>
            </CardHeader>
            <CardContent>
              <AddRecordForm />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ledger</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Reference</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Entered by</TableHead>
                  <TableHead className="text-right">Debit</TableHead>
                  <TableHead className="text-right">Credit</TableHead>
                  <TableHead className="text-right print:hidden">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(records ?? []).length === 0 && (
                  <TableRow>
                    <TableCell colSpan={8} className="text-center text-muted-foreground">
                      No entries yet.
                    </TableCell>
                  </TableRow>
                )}
                {(records ?? []).map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="whitespace-nowrap">{formatDate(record.date)}</TableCell>
                    <TableCell className="whitespace-nowrap font-mono text-xs">{record.reference}</TableCell>
                    <TableCell>
                      {record.category}
                      {record.source !== "manual" && (
                        <Badge variant="outline" className="ml-1.5 align-middle text-[10px]">
                          {record.source === "salary" ? "from Salaries" : "from Fees"}
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="max-w-64 truncate">{record.description ?? "—"}</TableCell>
                    <TableCell>{record.entered_by ?? "—"}</TableCell>
                    <TableCell className="text-right tabular-nums">
                      {record.type === "expense" ? sar(Number(record.amount)) : ""}
                    </TableCell>
                    <TableCell className="text-right tabular-nums">
                      {record.type === "income" ? sar(Number(record.amount)) : ""}
                    </TableCell>
                    <TableCell className="text-right print:hidden">
                      {record.source === "manual" ? (
                        <DeleteRecordButton
                          action={deleteFinanceRecord}
                          fieldName="recordId"
                          fieldValue={record.id}
                          itemLabel={`Journal ${record.reference} (${record.category})`}
                        />
                      ) : (
                        <span className="text-xs text-muted-foreground">
                          {record.source === "salary" ? "Edit in Salaries" : "Auto"}
                        </span>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            {(records ?? []).length === LEDGER_ROWS && (
              <p className="px-6 py-3 text-xs text-muted-foreground">
                Showing the latest {LEDGER_ROWS} entries. Totals above include every entry.
              </p>
            )}
          </Card>
        </TabsContent>

        <TabsContent value="fees">
          <FeesSection />
        </TabsContent>
        <TabsContent value="budgets" className="space-y-4">
          <Card className="print:hidden">
            <CardHeader>
              <CardTitle>Set a budget</CardTitle>
            </CardHeader>
            <CardContent>
              <SetBudgetForm />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Budgets</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Period</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Limit</TableHead>
                  <TableHead>Spent</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(budgets ?? []).map((budget) => {
                  const spent = spentByPeriodCategory.get(`${budget.period}:${budget.category}`) ?? 0;
                  const overBudget = spent > budget.limit_amount;
                  return (
                    <TableRow key={budget.id}>
                      <TableCell>{budget.period}</TableCell>
                      <TableCell>{budget.category}</TableCell>
                      <TableCell>{sar(Number(budget.limit_amount))}</TableCell>
                      <TableCell>{sar(spent)}</TableCell>
                      <TableCell>
                        <Badge variant={overBudget ? "destructive" : "default"}>
                          {overBudget ? "Over budget" : "On track"}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        <DeleteRecordButton
                          action={deleteBudget}
                          fieldName="budgetId"
                          fieldValue={budget.id}
                          itemLabel={`This budget for ${budget.category} (${budget.period})`}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="salaries" className="space-y-4">
          <Card className="print:hidden">
            <CardHeader>
              <CardTitle>Set salary allocation</CardTitle>
              <p className="text-sm text-muted-foreground">Each allocation is added to the ledger as a debit automatically.</p>
            </CardHeader>
            <CardContent>
              <SetSalaryForm people={(staff ?? []) as { id: string; name: string; role: "teacher" | "admin" }[]} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Allocations</CardTitle>
            </CardHeader>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Paid to</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Period</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(allocations ?? []).map((allocation) => {
                  const payeeName =
                    allocation.category === "staff"
                      ? (allocation.profile_id && staffNameById.get(allocation.profile_id)) ?? "—"
                      : (allocation.payee ?? "—");
                  const typeLabel =
                    allocation.category === "staff" && allocation.role
                      ? `Staff (${allocation.role})`
                      : SALARY_CATEGORY_LABEL[allocation.category];
                  return (
                    <TableRow key={allocation.id}>
                      <TableCell>{payeeName}</TableCell>
                      <TableCell>{typeLabel}</TableCell>
                      <TableCell>{allocation.period}</TableCell>
                      <TableCell className="whitespace-nowrap">{allocation.paid_on ? formatDate(allocation.paid_on) : "—"}</TableCell>
                      <TableCell className="text-right">{allocation.amount.toFixed(2)} SAR</TableCell>
                      <TableCell className="text-right">
                        <DeleteRecordButton
                          action={deleteSalaryAllocation}
                          fieldName="allocationId"
                          fieldValue={allocation.id}
                          itemLabel={`This allocation for ${payeeName} (${allocation.period})`}
                        />
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
