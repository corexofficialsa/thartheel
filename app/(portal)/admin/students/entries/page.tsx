import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { EntryFilter } from "@/components/admin/entry-filter";
import { PrintButton } from "@/components/finance/print-button";
import { PrintHeader } from "@/components/finance/print-header";
import { PageHeader } from "@/components/portal/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { requireRole } from "@/lib/auth/session";
import { resolveEntryRange } from "@/lib/class-entries/range";
import { formatDate, formatTime } from "@/lib/format-date";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Class entry log" };

const UUID = /^[0-9a-f-]{36}$/i;

// Every time a student pressed Join on a class, with the exact date and time.
// Admin only: teachers don't see this page or the table behind it.
export default async function AdminStudentEntriesPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string; person?: string }>;
}) {
  await requireRole("admin");
  const params = await searchParams;
  const range = resolveEntryRange(params);
  const personId = params.person && UUID.test(params.person) ? params.person : undefined;
  const supabase = await createClient();

  let query = supabase
    .from("class_entries")
    .select("id, classroom_name, user_id, entered_at")
    .eq("role", "student")
    .gte("entered_at", range.fromIso)
    .lt("entered_at", range.toIso)
    .order("entered_at", { ascending: false })
    .limit(2000);
  if (personId) query = query.eq("user_id", personId);

  const [{ data: students }, { data: entries }] = await Promise.all([
    supabase.from("profiles").select("id, name").eq("role", "student").order("name"),
    query,
  ]);

  const studentName = new Map((students ?? []).map((s) => [s.id, s.name]));
  const chosen = personId ? studentName.get(personId) : undefined;
  const subtitle = chosen ? `${chosen} · ${range.label}` : range.label;

  return (
    <div className="space-y-6">
      <PrintHeader title="Student class entry log" subtitle={subtitle} />
      <Link
        href="/admin/students"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground print:hidden"
      >
        <ArrowLeft className="size-4" /> Students
      </Link>
      <PageHeader
        title="Class entry log"
        description="Each time a student pressed Join to enter a class, with the date and time (Saudi time). Only admins see this."
        actions={<PrintButton label="Print / Save as PDF" />}
        className="print:hidden"
      />
      <Card>
        <CardHeader className="gap-4">
          <div>
            <CardTitle>{chosen ?? "All students"}</CardTitle>
            <CardDescription>
              {entries?.length ?? 0} entries · {range.label}
            </CardDescription>
          </div>
          <EntryFilter
            range={range}
            people={(students ?? []).map((s) => ({ id: s.id, name: s.name }))}
            personLabel="Student"
            personId={personId}
          />
        </CardHeader>
        <CardContent>
          {(entries ?? []).length === 0 ? (
            <p className="text-sm text-muted-foreground">No class entries in these dates.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  {!chosen && <TableHead>Student</TableHead>}
                  <TableHead>Class</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(entries ?? []).map((entry) => (
                  <TableRow key={entry.id}>
                    <TableCell className="whitespace-nowrap">{formatDate(entry.entered_at)}</TableCell>
                    <TableCell className="whitespace-nowrap tabular-nums">{formatTime(entry.entered_at)}</TableCell>
                    {!chosen && <TableCell>{studentName.get(entry.user_id) ?? "—"}</TableCell>}
                    <TableCell>{entry.classroom_name}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
