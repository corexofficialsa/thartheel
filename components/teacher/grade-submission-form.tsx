"use client";

import { useActionToast } from "@/lib/use-action-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { gradeSubmission } from "@/app/(portal)/teacher/homework/actions";

export function GradeSubmissionForm({
  submissionId,
  existingGrade,
  existingFeedback,
  hasRecording = false,
}: {
  submissionId: string;
  existingGrade?: number | null;
  existingFeedback?: string | null;
  hasRecording?: boolean;
}) {
  const [state, formAction, isPending] = useActionToast(gradeSubmission, "Grade saved.");

  return (
    <form action={formAction} className="flex flex-wrap items-start gap-2">
      <input type="hidden" name="submissionId" value={submissionId} />
      <Input
        name="grade"
        type="number"
        step="0.5"
        placeholder="Grade"
        defaultValue={existingGrade ?? ""}
        className="w-24"
      />
      <Textarea name="feedback" placeholder="Feedback (optional)" defaultValue={existingFeedback ?? ""} className="min-w-56 flex-1" rows={1} />
      <Button type="submit" size="sm" disabled={isPending}>
        {isPending ? "Saving..." : "Save"}
      </Button>
      {hasRecording && (
        <p className="w-full text-xs text-muted-foreground">Saving a grade deletes this recording. Listen to it first.</p>
      )}
      {state?.error && <p className="w-full text-xs text-destructive">{state.error}</p>}
    </form>
  );
}
