import type { Metadata } from "next";
import Link from "next/link";
import { EntryFilter } from "@/components/admin/entry-filter";
import { JoinClassroomButton } from "@/components/classroom/join-classroom-button";
import { PrintButton } from "@/components/finance/print-button";
import { PrintHeader } from "@/components/finance/print-header";
import { PageHeader } from "@/components/portal/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { requireRole } from "@/lib/auth/session";
import { resolveEntryRange } from "@/lib/class-entries/range";
import { formatDate, formatTime } from "@/lib/format-date";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Halaqa visits" };

export default async function AdminHalaqaVisitsPage({
  searchParams,
}: {
  searchParams: Promise<{ from?: string; to?: string }>;
}) {
  await requireRole("admin");
  const range = resolveEntryRange(await searchParams);
  const supabase = await createClient();

  const [{ data: classrooms }, { data: teachers }, { data: visits }] = await Promise.all([
    supabase.from("classrooms").select("id, name, teacher_id").order("name"),
    supabase.from("profiles").select("id, name").eq("role", "teacher"),
    supabase
      .from("class_entries")
      .select("id, classroom_id, classroom_name, user_id, entered_at")
      .in("role", ["admin", "board"])
      .gte("entered_at", range.fromIso)
      .lt("entered_at", range.toIso)
      .order("entered_at", { ascending: false })
      .limit(1000),
  ]);

  const visitorIds = [...new Set((visits ?? []).map((v) => v.user_id))];
  const { data: visitors } =
    visitorIds.length > 0
      ? await supabase.from("profiles").select("id, name").in("id", visitorIds)
      : { data: [] as { id: string; name: string }[] };

  const teacherName = new Map((teachers ?? []).map((t) => [t.id, t.name]));
  const visitorName = new Map((visitors ?? []).map((v) => [v.id, v.name]));
  const classroomTeacher = new Map((classrooms ?? []).map((c) => [c.id, c.teacher_id]));
  const teacherOf = (classroomId: string | null) => {
    const id = classroomId ? classroomTeacher.get(classroomId) : null;
    return id ? (teacherName.get(id) ?? "—") : "—";
  };

  return (
    <div className="space-y-6">
      <PrintHeader title="Halaqa visit record" subtitle={range.label} />
      <PageHeader
        title="Halaqa visits"
        description="Press Visit halaqa to enter a class. The date and time are saved in the visit record below."
        actions={<PrintButton label="Print / Save as PDF" />}
        className="print:hidden"
      />

      <Card className="print:hidden">
        <CardHeader>
          <CardTitle>Visit a halaqa</CardTitle>
          <CardDescription>{classrooms?.length ?? 0} classes</CardDescription>
        </CardHeader>
        <CardContent className="divide-y">
          {(classrooms ?? []).length === 0 && <p className="text-sm text-muted-foreground">No classes yet.</p>}
          {(classrooms ?? []).map((classroom) => (
            <div key={classroom.id} className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
              <div className="min-w-0">
                <p className="font-medium">{classroom.name}</p>
                <p className="text-sm text-muted-foreground">
                  {classroom.teacher_id ? (teacherName.get(classroom.teacher_id) ?? "—") : "No teacher"}
                </p>
              </div>
              <JoinClassroomButton classroomId={classroom.id} label="Visit halaqa" recordedText="Visit recorded." refresh />
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="gap-4">
          <div>
            <CardTitle>Visit record</CardTitle>
            <CardDescription>
              {visits?.length ?? 0} visits · {range.label} · Saudi time
            </CardDescription>
          </div>
          <EntryFilter range={range} />
        </CardHeader>
        <CardContent>
          {(visits ?? []).length === 0 ? (
            <p className="text-sm text-muted-foreground">No visits in these dates.</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Halaqa</TableHead>
                  <TableHead>Teacher</TableHead>
                  <TableHead>Visited by</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {(visits ?? []).map((visit) => (
                  <TableRow key={visit.id}>
                    <TableCell className="whitespace-nowrap">{formatDate(visit.entered_at)}</TableCell>
                    <TableCell className="whitespace-nowrap tabular-nums">{formatTime(visit.entered_at)}</TableCell>
                    <TableCell>{visit.classroom_name}</TableCell>
                    <TableCell>{teacherOf(visit.classroom_id)}</TableCell>
                    <TableCell>{visitorName.get(visit.user_id) ?? "—"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <p className="text-sm text-muted-foreground print:hidden">
        Written reports from visits go in{" "}
        <Link href="/admin/visit-reports" className="font-medium text-primary underline underline-offset-4">
          Halaqa visit reports
        </Link>
        .
      </p>
    </div>
  );
}
