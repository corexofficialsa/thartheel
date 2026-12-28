import type { Metadata } from "next";
import Link from "next/link";
import { CalendarClock, ChevronDown, Download, ImageIcon, Plus, RotateCcw } from "lucide-react";
import { DeleteRecordButton } from "@/components/finance/delete-record-button";
import { CreateHomeworkForm } from "@/components/teacher/create-homework-form";
import { EditHomeworkDialog } from "@/components/teacher/edit-homework-dialog";
import { GradeSubmissionForm } from "@/components/teacher/grade-submission-form";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { requireRole } from "@/lib/auth/session";
import { createSignedUrls } from "@/lib/storage/signed-url";
import { createClient } from "@/lib/supabase/server";
import type { HomeworkMode } from "@/lib/supabase/types";
import { allowResubmission, deleteHomework } from "./actions";
import { PageHeader } from "@/components/portal/page-header";
import { formatDateTime } from "@/lib/format-date";
import { cn } from "@/lib/utils";
import { HomeworkImage } from "@/components/homework/homework-image";

export const metadata: Metadata = { title: "Homework" };

const MODE_LABEL: Record<HomeworkMode, string> = { text: "Text", audio: "Audio", video: "Video" };

function AllowResubmitButton({
  homeworkId,
  studentId,
  granted,
  label,
}: {
  homeworkId: string;
  studentId: string;
  granted: boolean;
  label: string;
}) {
  if (granted) return <Badge variant="outline">Reopened for this student</Badge>;
  return (
    <form action={allowResubmission}>
      <input type="hidden" name="homeworkId" value={homeworkId} />
      <input type="hidden" name="studentId" value={studentId} />
      <Button type="submit" size="sm" variant="ghost">
        <RotateCcw className="size-3.5" /> {label}
      </Button>
    </form>
  );
}

// preload="none": nothing downloads until the teacher presses play. Browser
// recordings often carry no duration, so "metadata" made phones download the
// whole file for every submission on every page view (Supabase egress).
// Signed URLs come from storage RLS; if one can't be made, say so rather than
// rendering nothing (an empty card read as "the student sent nothing").
function SubmissionMedia({ kind, url }: { kind: "video" | "audio"; url: string | null }) {
  if (!url) {
    return (
      <p className="text-xs text-destructive">
        This {kind} recording couldn&apos;t be loaded. Refresh the page, or ask the student to re-upload it.
      </p>
    );
  }
  return (
    <div className="w-full space-y-1 sm:w-auto">
      {kind === "video" ? (
        <video src={url} controls playsInline preload="none" className="max-h-72 w-full rounded-md bg-black sm:w-96" />
      ) : (
        <audio src={url} controls preload="none" className="w-full sm:w-80" />
      )}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        <Download className="size-3" /> Open / download {kind}
      </a>
    </div>
  );
}

// Request time for this render (pages here are always rendered per request).
function requestTime() {
  return Date.now();
}

// "in 3 days", "2 hours ago": quicker to scan in a list than a full date.
function relativeDue(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  const abs = Math.abs(diff);
  const [value, unit] =
    abs < 3_600_000
      ? [Math.round(abs / 60_000), "minute"]
      : abs < 86_400_000
        ? [Math.round(abs / 3_600_000), "hour"]
        : [Math.round(abs / 86_400_000), "day"];
  const amount = `${Math.max(value, 1)} ${unit}${Math.max(value, 1) === 1 ? "" : "s"}`;
  return diff >= 0 ? `due in ${amount}` : `closed ${amount} ago`;
}

export default async function TeacherHomeworkPage({ searchParams }: { searchParams: Promise<{ classroom?: string }> }) {
  const profile = await requireRole("teacher");
  const { classroom: classroomFilter } = await searchParams;
  const supabase = await createClient();

  const { data: classrooms } = await supabase
    .from("classrooms")
    .select("id, name")
    .eq("teacher_id", profile.id)
    .order("created_at", { ascending: false });
  const classroomIds = (classrooms ?? []).map((c) => c.id);
  const classroomNameById = new Map((classrooms ?? []).map((c) => [c.id, c.name]));

  const [{ data: homeworkList }, { data: enrollments }] = await Promise.all([
    classroomIds.length > 0
      ? supabase
          .from("homework")
          .select("id, classroom_id, title, description, due_date, allowed_modes, attachment_url")
          .in("classroom_id", classroomIds)
          .order("due_date", { ascending: false })
      : Promise.resolve({
          data: [] as {
            id: string;
            classroom_id: string;
            title: string;
            description: string | null;
            due_date: string;
            allowed_modes: HomeworkMode[];
            attachment_url: string | null;
          }[],
        }),
    classroomIds.length > 0
      ? supabase.from("classroom_students").select("classroom_id, student_id").in("classroom_id", classroomIds)
      : Promise.resolve({ data: [] as { classroom_id: string; student_id: string }[] }),
  ]);

  const homeworkIds = (homeworkList ?? []).map((h) => h.id);
  const [{ data: submissions }, { data: grants }] = await Promise.all([
    homeworkIds.length > 0
      ? supabase
          .from("homework_submissions")
          .select("id, homework_id, student_id, text_answer, video_url, audio_url, submitted_at")
          .in("homework_id", homeworkIds)
      : Promise.resolve({
          data: [] as {
            id: string;
            homework_id: string;
            student_id: string;
            text_answer: string | null;
            video_url: string | null;
            audio_url: string | null;
            submitted_at: string;
          }[],
        }),
    homeworkIds.length > 0
      ? supabase.from("homework_resubmit_grants").select("homework_id, student_id").in("homework_id", homeworkIds)
      : Promise.resolve({ data: [] as { homework_id: string; student_id: string }[] }),
  ]);

  const studentIds = [
    ...new Set([...(submissions ?? []).map((s) => s.student_id), ...(enrollments ?? []).map((e) => e.student_id)]),
  ];
  const submissionIds = (submissions ?? []).map((s) => s.id);
  const [{ data: students }, { data: grades }] = await Promise.all([
    studentIds.length > 0
      ? supabase.from("profiles").select("id, name").in("id", studentIds)
      : Promise.resolve({ data: [] as { id: string; name: string }[] }),
    submissionIds.length > 0
      ? supabase.from("homework_grades").select("submission_id, grade, feedback").in("submission_id", submissionIds)
      : Promise.resolve({ data: [] as { submission_id: string; grade: number | null; feedback: string | null }[] }),
  ]);
  const studentNameById = new Map((students ?? []).map((s) => [s.id, s.name]));
  const gradeBySubmissionId = new Map((grades ?? []).map((g) => [g.submission_id, g]));
  const grantKeys = new Set((grants ?? []).map((g) => `${g.homework_id}:${g.student_id}`));

  const mediaPaths = (submissions ?? []).flatMap((s) => [s.video_url, s.audio_url].filter((p): p is string => Boolean(p)));
  const attachmentPaths = (homeworkList ?? []).map((h) => h.attachment_url).filter((p): p is string => Boolean(p));
  const [signedUrls, attachmentUrls] = await Promise.all([
    createSignedUrls("homework-submissions", mediaPaths),
    createSignedUrls("homework-attachments", attachmentPaths),
  ]);

  const submissionsByHomeworkId = new Map<string, NonNullable<typeof submissions>>();
  for (const submission of submissions ?? []) {
    const list = submissionsByHomeworkId.get(submission.homework_id) ?? [];
    list.push(submission);
    submissionsByHomeworkId.set(submission.homework_id, list);
  }
  const studentsByClassroom = new Map<string, string[]>();
  for (const e of enrollments ?? []) {
    const list = studentsByClassroom.get(e.classroom_id) ?? [];
    list.push(e.student_id);
    studentsByClassroom.set(e.classroom_id, list);
  }

  const activeClassroom = classroomFilter && classroomNameById.has(classroomFilter) ? classroomFilter : null;
  const visible = (homeworkList ?? []).filter((hw) => !activeClassroom || hw.classroom_id === activeClassroom);
  const now = requestTime();
  // Open: soonest due first. Closed: most recent first (already ordered so).
  const open = visible.filter((hw) => new Date(hw.due_date).getTime() >= now).reverse();
  const closed = visible.filter((hw) => new Date(hw.due_date).getTime() < now);
  const toGradeTotal = visible.reduce(
    (sum, hw) => sum + (submissionsByHomeworkId.get(hw.id) ?? []).filter((s) => !gradeBySubmissionId.has(s.id)).length,
    0
  );

  function renderHomework(hw: NonNullable<typeof homeworkList>[number]) {
    const hwSubmissions = submissionsByHomeworkId.get(hw.id) ?? [];
    const isPastDue = new Date(hw.due_date).getTime() < now;
    const enrolled = studentsByClassroom.get(hw.classroom_id) ?? [];
    const submittedIds = new Set(hwSubmissions.map((s) => s.student_id));
    const missing = enrolled.filter((id) => !submittedIds.has(id));
    const toGrade = hwSubmissions.filter((s) => !gradeBySubmissionId.has(s.id));
    const graded = hwSubmissions.filter((s) => gradeBySubmissionId.has(s.id));
    const percent = enrolled.length > 0 ? Math.round((Math.min(hwSubmissions.length, enrolled.length) / enrolled.length) * 100) : 0;
    const imageUrl = hw.attachment_url ? (attachmentUrls.get(hw.attachment_url) ?? null) : null;

    function renderSubmission(submission: (typeof hwSubmissions)[number]) {
      const grade = gradeBySubmissionId.get(submission.id);
      return (
        <details
          key={submission.id}
          open={!grade}
          className="group/sub rounded-lg border bg-background/60 text-sm open:shadow-sm"
        >
          <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-medium text-primary">
              {(studentNameById.get(submission.student_id) ?? "S").slice(0, 1).toUpperCase()}
            </span>
            <span className="min-w-0 flex-1 truncate font-medium">{studentNameById.get(submission.student_id) ?? "Student"}</span>
            {grade ? (
              <Badge variant="secondary">Grade {grade.grade ?? "—"}</Badge>
            ) : (
              <Badge>To grade</Badge>
            )}
            <ChevronDown className="size-4 shrink-0 text-muted-foreground transition-transform group-open/sub:rotate-180" />
          </summary>
          <div className="space-y-3 border-t px-3 pb-3 pt-3">
            {submission.text_answer && <p className="whitespace-pre-line text-muted-foreground">{submission.text_answer}</p>}
            {(submission.video_url || submission.audio_url) && (
              <div className="flex flex-wrap gap-3">
                {submission.video_url && <SubmissionMedia kind="video" url={signedUrls.get(submission.video_url) ?? null} />}
                {submission.audio_url && <SubmissionMedia kind="audio" url={signedUrls.get(submission.audio_url) ?? null} />}
              </div>
            )}
            {grade && !submission.video_url && !submission.audio_url && !submission.text_answer && (
              <p className="text-xs text-muted-foreground">Recording deleted after grading.</p>
            )}
            <GradeSubmissionForm
              submissionId={submission.id}
              existingGrade={grade?.grade}
              existingFeedback={grade?.feedback}
              hasRecording={Boolean(submission.video_url || submission.audio_url)}
            />
            {(grade || isPastDue) && (
              <AllowResubmitButton
                homeworkId={hw.id}
                studentId={submission.student_id}
                granted={grantKeys.has(`${hw.id}:${submission.student_id}`)}
                label="Allow resubmission"
              />
            )}
          </div>
        </details>
      );
    }

    return (
      <details key={hw.id} className="group overflow-hidden rounded-xl border bg-card transition-shadow open:shadow-soft">
        <summary className="flex cursor-pointer list-none items-start gap-3 p-4 hover:bg-muted/40 [&::-webkit-details-marker]:hidden">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex items-start gap-2">
              <p className="min-w-0 flex-1 font-medium leading-snug" dir="auto">
                {hw.title}
              </p>
              {toGrade.length > 0 && (
                <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-xs font-medium text-primary-foreground">
                  {toGrade.length} to grade
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
              <span>{classroomNameById.get(hw.classroom_id) ?? "Classroom"}</span>
              <span className="inline-flex items-center gap-1" title={formatDateTime(hw.due_date)}>
                <CalendarClock className="size-3" /> {relativeDue(hw.due_date)}
              </span>
              {hw.attachment_url && (
                <span className="inline-flex items-center gap-1">
                  <ImageIcon className="size-3" /> Picture
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted" aria-hidden>
                <div
                  className={cn("h-full rounded-full", percent === 100 ? "bg-navy dark:bg-white" : "bg-blue")}
                  style={{ width: `${percent}%` }}
                />
              </div>
              <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                {hwSubmissions.length}/{enrolled.length} submitted
              </span>
            </div>
          </div>
          <ChevronDown className="mt-0.5 size-5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>

        <div className="space-y-5 border-t px-4 pb-4 pt-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-2">
              <p className="text-xs text-muted-foreground">Due {formatDateTime(hw.due_date)}</p>
              <div className="flex flex-wrap gap-1">
                {hw.allowed_modes.map((m) => (
                  <Badge key={m} variant="outline">
                    {MODE_LABEL[m]}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-1">
              <EditHomeworkDialog homework={hw} />
              <DeleteRecordButton
                action={deleteHomework}
                fieldName="homeworkId"
                fieldValue={hw.id}
                itemLabel={`"${hw.title}" and all of its submissions and grades`}
              />
            </div>
          </div>

          {(hw.description || hw.attachment_url) && (
            <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_auto]">
              {hw.description && (
                <p className="whitespace-pre-line text-sm text-muted-foreground" dir="auto">
                  {hw.description}
                </p>
              )}
              {hw.attachment_url && (
                <div className="sm:max-w-56">
                  <HomeworkImage url={imageUrl} />
                </div>
              )}
            </div>
          )}

          <section className="space-y-2">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Submissions · {hwSubmissions.length}
            </h3>
            {hwSubmissions.length === 0 ? (
              <p className="rounded-lg border border-dashed px-3 py-4 text-center text-sm text-muted-foreground">
                No submissions yet.
              </p>
            ) : (
              <div className="space-y-2">
                {toGrade.map(renderSubmission)}
                {graded.map(renderSubmission)}
              </div>
            )}
          </section>

          {isPastDue && missing.length > 0 && (
            <section className="space-y-2">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Didn&apos;t submit · {missing.length}
              </h3>
              <ul className="divide-y rounded-lg border">
                {missing.map((studentId) => (
                  <li key={studentId} className="flex items-center justify-between gap-2 px-3 py-1.5 text-sm">
                    <span className="truncate">{studentNameById.get(studentId) ?? "Student"}</span>
                    <AllowResubmitButton
                      homeworkId={hw.id}
                      studentId={studentId}
                      granted={grantKeys.has(`${hw.id}:${studentId}`)}
                      label="Allow late submission"
                    />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </details>
    );
  }

  const chipClass = (active: boolean) =>
    cn(
      "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
      active ? "border-primary bg-primary text-primary-foreground" : "bg-card text-muted-foreground hover:text-foreground"
    );

  return (
    <div className="space-y-6">
      <PageHeader title="Homework" description="Assign homework and review student submissions." />

      <details className="group rounded-xl border bg-card" open={(homeworkList ?? []).length === 0}>
        <summary className="flex cursor-pointer list-none items-center gap-3 p-4 [&::-webkit-details-marker]:hidden">
          <span className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-primary">
            <Plus className="size-4" />
          </span>
          <span className="flex-1">
            <span className="block font-medium">Post new homework</span>
            <span className="block text-xs text-muted-foreground">Instructions, a picture, and which answers students can send.</span>
          </span>
          <ChevronDown className="size-5 text-muted-foreground transition-transform group-open:rotate-180" />
        </summary>
        <div className="border-t p-4">
          <CreateHomeworkForm classrooms={classrooms ?? []} />
        </div>
      </details>

      {(classrooms ?? []).length > 1 && (
        <nav className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1" aria-label="Filter by classroom">
          <Link href="/teacher/homework" className={chipClass(!activeClassroom)} scroll={false}>
            All classes
          </Link>
          {(classrooms ?? []).map((c) => (
            <Link key={c.id} href={`/teacher/homework?classroom=${c.id}`} className={chipClass(activeClassroom === c.id)} scroll={false}>
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      {visible.length === 0 ? (
        <p className="rounded-xl border border-dashed px-4 py-8 text-center text-sm text-muted-foreground">
          No homework yet. Post one above.
        </p>
      ) : (
        <>
          {toGradeTotal > 0 && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium text-foreground">{toGradeTotal}</span> submission{toGradeTotal === 1 ? "" : "s"} waiting
              for a grade. Tap a homework to open it.
            </p>
          )}
          {open.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-semibold">Open · {open.length}</h2>
              <div className="space-y-3">{open.map(renderHomework)}</div>
            </section>
          )}
          {closed.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-semibold text-muted-foreground">Closed · {closed.length}</h2>
              <div className="space-y-3">{closed.map(renderHomework)}</div>
            </section>
          )}
        </>
      )}
    </div>
  );
}
