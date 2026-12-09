"use client";

import { useActionToast } from "@/lib/use-action-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { uploadTeachingNote, type ActionState } from "@/app/(portal)/teacher/academics/actions";
import { uploadToBucket } from "@/lib/storage/browser-upload";

const MAX_MB = 25; // teaching-notes bucket limit (0048)

export function UploadTeachingNoteForm({ levels, userId }: { levels: { id: string; name: string }[]; userId: string }) {
  const [state, formAction, isPending] = useActionToast(async (prev: ActionState, formData: FormData) => {
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) return { error: "Choose a file to upload." };
    const uploaded = await uploadToBucket("teaching-notes", userId, file, MAX_MB);
    if ("error" in uploaded) return { error: uploaded.error };
    formData.delete("file");
    formData.set("filePath", uploaded.path);
    return uploadTeachingNote(prev, formData);
  }, "Teaching note uploaded.");

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-4">
      <Input name="title" placeholder="Note title" required className="sm:col-span-2" />
      <Select name="levelId">
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Level (optional)" />
        </SelectTrigger>
        <SelectContent>
          {levels.map((level) => (
            <SelectItem key={level.id} value={level.id}>
              {level.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input name="file" type="file" required />
      <p className="text-xs text-muted-foreground sm:col-span-4">PDF, Word, images or audio, up to {MAX_MB} MB.</p>
      {state?.error && <p className="text-sm text-destructive sm:col-span-4">{state.error}</p>}
      <Button type="submit" disabled={isPending}>
        {isPending ? "Uploading..." : "Upload note"}
      </Button>
    </form>
  );
}
