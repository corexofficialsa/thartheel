"use client";

import { useActionToast } from "@/lib/use-action-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { uploadVisitReport, type ActionState } from "@/app/(portal)/admin/visit-reports/actions";
import { uploadToBucket } from "@/lib/storage/browser-upload";

const MAX_MB = 25; // halaqa-visit-reports bucket limit (0048)

export function UploadVisitReportForm({ classrooms, userId }: { classrooms: { id: string; name: string }[]; userId: string }) {
  const [state, formAction, isPending] = useActionToast(async (prev: ActionState, formData: FormData) => {
    const file = formData.get("file");
    formData.delete("file");
    if (file instanceof File && file.size > 0) {
      const uploaded = await uploadToBucket("halaqa-visit-reports", userId, file, MAX_MB);
      if ("error" in uploaded) return { error: uploaded.error };
      formData.set("filePath", uploaded.path);
    }
    return uploadVisitReport(prev, formData);
  }, "Visit report saved.");

  return (
    <form action={formAction} className="grid gap-3 sm:grid-cols-2">
      <Input name="title" placeholder="Report title" required />
      <Select name="classroomId">
        <SelectTrigger className="w-full">
          <SelectValue placeholder="Classroom (optional)" />
        </SelectTrigger>
        <SelectContent>
          {classrooms.map((c) => (
            <SelectItem key={c.id} value={c.id}>
              {c.name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Input name="visitedAt" type="date" />
      <Input name="file" type="file" accept="image/*,.pdf" />
      <Textarea name="notes" placeholder="Inspection notes..." rows={3} className="sm:col-span-2" />
      {state?.error && <p className="text-sm text-destructive sm:col-span-2">{state.error}</p>}
      <div className="sm:col-span-2">
        <Button type="submit" disabled={isPending}>
          {isPending ? "Uploading..." : "Save report"}
        </Button>
      </div>
    </form>
  );
}
