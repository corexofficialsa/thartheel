"use client";

import { useCallback, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { HomeworkSubmissionForm } from "@/components/student/homework-submission-form";
import type { HomeworkMode } from "@/lib/supabase/types";

const MODE_LABEL: Record<HomeworkMode, string> = { text: "written", audio: "audio", video: "video" };

export function HomeworkSubmitDialog({
  homeworkId,
  title,
  studentId,
  allowedModes,
  existingTextAnswer,
  existingVideoPath,
  existingAudioPath,
  imageUrl,
  description,
}: {
  homeworkId: string;
  title: string;
  imageUrl?: string | null;
  description?: string | null;
  studentId: string;
  allowedModes: HomeworkMode[];
  existingTextAnswer?: string | null;
  existingVideoPath?: string | null;
  existingAudioPath?: string | null;
}) {
  const [open, setOpen] = useState(false);
  const hasExisting = Boolean(existingTextAnswer || existingVideoPath || existingAudioPath);

  const handleSubmitted = useCallback(() => {
    setOpen(false);
    toast.success("Homework submitted.");
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <Button type="button" onClick={() => setOpen(true)}>
        {hasExisting ? "Edit submission" : "Submit homework"}
      </Button>
      <DialogContent className="max-h-[90svh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            Answer with {allowedModes.map((m) => MODE_LABEL[m]).join(", ")}
            {allowedModes.length > 1 ? " — any one is enough." : "."}
          </DialogDescription>
        </DialogHeader>
        {/* The page to read from stays pinned in view while recording. */}
        {(imageUrl || description) && (
          <div className="sticky -top-4 z-10 -mx-4 space-y-2 border-b bg-popover/95 px-4 pb-3 pt-1 backdrop-blur">
            {imageUrl && (
              <a href={imageUrl} target="_blank" rel="noopener noreferrer" className="block" title="Open full size">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageUrl}
                  alt="Homework page"
                  className="mx-auto max-h-[38svh] w-auto max-w-full rounded-md border object-contain"
                />
              </a>
            )}
            {description && <p className="whitespace-pre-line text-xs text-muted-foreground">{description}</p>}
            {imageUrl && <p className="text-center text-[11px] text-muted-foreground">Tap the picture to open it full size.</p>}
          </div>
        )}
        <HomeworkSubmissionForm
          homeworkId={homeworkId}
          studentId={studentId}
          allowedModes={allowedModes}
          existingTextAnswer={existingTextAnswer}
          existingVideoPath={existingVideoPath}
          existingAudioPath={existingAudioPath}
          onSubmitted={handleSubmitted}
        />
      </DialogContent>
    </Dialog>
  );
}
