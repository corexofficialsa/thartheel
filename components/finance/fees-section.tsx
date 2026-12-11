import { CreateInvoiceForm } from "@/components/finance/create-invoice-form";
import { DeleteRecordButton } from "@/components/finance/delete-record-button";
import { DownloadInvoiceButton } from "@/components/finance/download-invoice-button";
import { InvoicePaymentControls } from "@/components/finance/invoice-payment-controls";
import { RegistrationFeeForm } from "@/components/finance/registration-fee-form";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { deleteFeeInvoice } from "@/app/(portal)/finance/ledger/actions";
import { getRegistrationFee } from "@/lib/finance/settings";
import { createClient } from "@/lib/supabase/server";

const sar = (n: number) => `${n.toFixed(2)} SAR`;

function invoiceStatus(invoice: { status: string; amount: number; amount_paid: number }) {
  if (invoice.status === "paid") return { label: "paid", variant: "default" as const };
  if (invoice.amount_paid > 0) return { label: "partial", variant: "outline" as const };
  return { label: invoice.status, variant: "secondary" as const };
}

// Fees: what each student owes, then every invoice. Finance gets the controls
// (create, record payments, edit, delete); admin sees the same, read-only.
export async function FeesSection({ readOnly = false }: { readOnly?: boolean }) {
  const supabase = await createClient();
  const [{ data: invoices }, { data: students }, registrationFee] = await Promise.all([
    supabase
      .from("fee_invoices")
      .select("id, student_id, period, amount, amount_paid, status, paid_at")
      .order("period", { ascending: false }),
    // Pending students too: registration invoices belong to them.
    supabase.from("profiles").select("id, name, status").eq("role", "student").order("name"),
    readOnly ? Promise.resolve(null) : getRegistrationFee(),
  ]);
  const nameById = new Map((students ?? []).map((s) => [s.id, s.name]));
  const activeStudents = (students ?? []).filter((s) => s.status === "active");

  // Per-student totals: billed, paid, balance still to pay.
  const totals = new Map<string, { billed: number; paid: number }>();
  for (const invoice of invoices ?? []) {
    const t = totals.get(invoice.student_id) ?? { billed: 0, paid: 0 };
    t.billed += Number(invoice.amount);
    t.paid += Number(invoice.amount_paid);
    totals.set(invoice.student_id, t);
  }
  const balances = [...totals.entries()]
    .map(([studentId, t]) => ({ studentId, ...t, balance: t.billed - t.paid }))
    .sort((a, b) => b.balance - a.balance);
  const totalOutstanding = balances.reduce((sum, b) => sum + Math.max(b.balance, 0), 0);

  return (
    <div className="space-y-4">
      {!readOnly && (
        <div className="grid gap-4 lg:grid-cols-2 print:hidden">
          <Card>
            <CardHeader>
              <CardTitle>Create fee invoice</CardTitle>
            </CardHeader>
            <CardContent>
              <CreateInvoiceForm students={activeStudents} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Registration fee</CardTitle>
              <CardDescription>Charged to each new student registration.</CardDescription>
            </CardHeader>
            <CardContent>
              <RegistrationFeeForm currentFee={registrationFee ?? 0} />
            </CardContent>
          </Card>
        </div>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Balance pending per student</CardTitle>
          <CardDescription>
            Total outstanding: <span className="font-medium text-foreground">{sar(totalOutstanding)}</span>
          </CardDescription>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead className="text-right">Billed</TableHead>
              <TableHead className="text-right">Paid</TableHead>
              <TableHead className="text-right">Balance due</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {balances.length === 0 && (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground">
                  No invoices yet.
                </TableCell>
              </TableRow>
            )}
            {balances.map((b) => (
              <TableRow key={b.studentId}>
                <TableCell>{nameById.get(b.studentId) ?? "Student"}</TableCell>
                <TableCell className="text-right tabular-nums">{sar(b.billed)}</TableCell>
                <TableCell className="text-right tabular-nums">{sar(b.paid)}</TableCell>
                <TableCell className={`text-right font-medium tabular-nums ${b.balance > 0 ? "text-destructive" : ""}`}>
                  {sar(b.balance)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invoices</CardTitle>
          <CardDescription>Monthly fees and registration fees. Payments are added to the ledger automatically.</CardDescription>
        </CardHeader>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Student</TableHead>
              <TableHead>Period</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="text-right">Paid</TableHead>
              <TableHead className="text-right">Balance</TableHead>
              <TableHead>Status</TableHead>
              {!readOnly && <TableHead className="text-right">Action</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {(invoices ?? []).map((invoice) => {
              const studentName = nameById.get(invoice.student_id) ?? "Student";
              const status = invoiceStatus(invoice);
              return (
                <TableRow key={invoice.id}>
                  <TableCell>{studentName}</TableCell>
                  <TableCell className="capitalize">{invoice.period}</TableCell>
                  <TableCell className="text-right tabular-nums">{sar(invoice.amount)}</TableCell>
                  <TableCell className="text-right tabular-nums">{sar(invoice.amount_paid)}</TableCell>
                  <TableCell className="text-right tabular-nums">{sar(invoice.amount - invoice.amount_paid)}</TableCell>
                  <TableCell>
                    <Badge variant={status.variant}>{status.label}</Badge>
                  </TableCell>
                  {!readOnly && (
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1">
                        {invoice.status === "paid" && (
                          <DownloadInvoiceButton
                            invoiceId={invoice.id}
                            studentName={studentName}
                            period={invoice.period}
                            amount={invoice.amount}
                            paidAt={invoice.paid_at}
                          />
                        )}
                        <InvoicePaymentControls
                          invoiceId={invoice.id}
                          amount={invoice.amount}
                          amountPaid={invoice.amount_paid}
                          isPaid={invoice.status === "paid"}
                        />
                        <DeleteRecordButton
                          action={deleteFeeInvoice}
                          fieldName="invoiceId"
                          fieldValue={invoice.id}
                          itemLabel={`This ${invoice.period} invoice for ${studentName} (payments already in the ledger stay there)`}
                        />
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
