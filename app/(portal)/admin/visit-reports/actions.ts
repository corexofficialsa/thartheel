"use server";

import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth/session";
import type { DeleteResult } from "@/components/common/confirm-delete-button";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";

export type ActionState = { error?: string } | undefined;

export async function uploadVisitReport(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const title = formData.get("title");
  const notes = formData.get("notes");
  const classroomId = formData.get("classroomId");
  const visitedAt = formData.get("visitedAt");
  const filePath = formData.get("filePath");

  if (typeof title !== "string" || !title.trim()) return { error: "Enter a title." };

  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not authenticated." };
  const supabase = await createClient();

  // Optional file, uploaded by the browser to the admin's own folder (lib/storage/browser-upload).
  let fileUrl: string | null = null;
  if (typeof filePath === "string" && filePath) {
    if (!filePath.startsWith(`${profile.id}/`) || filePath.includes("..")) return { error: "Invalid file." };
    fileUrl = filePath;
  }

  const { error } = await supabase.from("halaqa_visit_reports").insert({
    title: title.trim(),
    notes: typeof notes === "string" && notes.trim() ? notes.trim() : null,
    classroom_id: typeof classroomId === "string" && classroomId ? classroomId : null,
    visited_at: typeof visitedAt === "string" && visitedAt ? visitedAt : new Date().toISOString().slice(0, 10),
    file_url: fileUrl,
    created_by: profile.id,
  });

  if (error) {
    if (fileUrl) await createAdminClient().storage.from("halaqa-visit-reports").remove([fileUrl]);
    return { error: "Could not save visit report." };
  }

  revalidatePath("/admin/visit-reports");
  revalidatePath("/board/visit-reports");
}

// RLS (halaqa_visit_reports_admin_write) gates the row delete; the attached
// file is removed with the service client once the row is confirmed gone.
export async function deleteVisitReport(reportId: string): Promise<DeleteResult> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("halaqa_visit_reports")
    .delete()
    .eq("id", reportId)
    .select("file_url");
  if (error || !data?.length) return { ok: false, error: "Could not delete this report." };
  const fileUrl = data[0].file_url;
  if (fileUrl) await createAdminClient().storage.from("halaqa-visit-reports").remove([fileUrl]);
  revalidatePath("/admin/visit-reports");
  revalidatePath("/board/visit-reports");
  return { ok: true };
}
