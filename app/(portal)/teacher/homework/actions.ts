"use server";

import { revalidatePath } from "next/cache";
import { riyadhInputToIso } from "@/lib/format-date";
import { getCurrentProfile } from "@/lib/auth/session";
import { parseAllowedModes } from "@/lib/homework/modes";
import { notify } from "@/lib/notify";
import { createAdminClient } from "@/lib/supabase/admin";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format-date";

export type ActionState = { error?: string } | undefined;

const ATTACHMENT_BUCKET = "homework-attachments";
const MAX_IMAGE_BYTES = 8 * 1024 * 1024; // matches the bucket limit (0053)
const IMAGE_EXTENSIONS: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
  "image/heic": "heic",
  "image/heif": "heif",
};

// Returns the stored path, null when no image was picked, or an error.
async function uploadHomeworkImage(
  supabase: Awaited<ReturnType<typeof createClient>>,
  teacherId: string,
  formData: FormData
): Promise<{ path: string | null } | { error: string }> {
  const image = formData.get("image");
  if (!(image instanceof File) || image.size === 0) return { path: null };
  const extension = IMAGE_EXTENSIONS[image.type];
  if (!extension) return { error: "The picture must be a JPG, PNG, WebP or GIF image." };
  if (image.size > MAX_IMAGE_BYTES) return { error: "The picture is too large — the limit is 8 MB." };

  const path = `${teacherId}/${crypto.randomUUID()}.${extension}`;
  const { error } = await supabase.storage.from(ATTACHMENT_BUCKET).upload(path, image, { contentType: image.type });
  if (error) return { error: "Could not upload the picture. Please try again." };
  return { path };
}

export async function createHomework(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const classroomId = formData.get("classroomId");
  const title = formData.get("title");
  const description = formData.get("description");
  const dueDate = formData.get("dueDate");

  if (typeof classroomId !== "string" || !classroomId) return { error: "Select a classroom." };
  if (typeof title !== "string" || !title.trim()) return { error: "Enter a title." };
  if (typeof dueDate !== "string" || !dueDate) return { error: "Set a due date." };
  const dueIso = riyadhInputToIso(dueDate);
  if (!dueIso) return { error: "Set a valid due date." };
  const allowedModes = parseAllowedModes(formData);
  if (allowedModes.length === 0) return { error: "Pick at least one accepted answer type." };

  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not authenticated." };
  const supabase = await createClient();

  const image = await uploadHomeworkImage(supabase, profile.id, formData);
  if ("error" in image) return { error: image.error };

  const { data: homework, error } = await supabase
    .from("homework")
    .insert({
      classroom_id: classroomId,
      teacher_id: profile.id,
      title: title.trim(),
      description: typeof description === "string" && description.trim() ? description.trim() : null,
      due_date: dueIso,
      allowed_modes: allowedModes,
      attachment_url: image.path,
    })
    .select("id")
    .single();

  if (error || !homework) {
    if (image.path) await supabase.storage.from(ATTACHMENT_BUCKET).remove([image.path]);
    return { error: "Could not create homework." };
  }

  const [{ data: classroom }, { data: enrollments }] = await Promise.all([
    supabase.from("classrooms").select("name").eq("id", classroomId).single(),
    supabase.from("classroom_students").select("student_id").eq("classroom_id", classroomId),
  ]);

  const studentIds = (enrollments ?? []).map((e) => e.student_id);
  if (studentIds.length > 0) {
    const { data: students } = await supabase.from("profiles").select("name, whatsapp_number").in("id", studentIds);
    await Promise.all(
      (students ?? [])
        .filter((s) => s.whatsapp_number)
        .map((s) =>
          notify("whatsapp", s.whatsapp_number as string, "homework_posted", {
            name: s.name,
            classroomName: classroom?.name ?? "your classroom",
            title: title.trim(),
            dueDate: formatDate(dueDate),
          })
        )
    );
  }

  revalidatePath("/teacher/homework");
}

export async function gradeSubmission(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const submissionId = formData.get("submissionId");
  const grade = formData.get("grade");
  const feedback = formData.get("feedback");

  if (typeof submissionId !== "string") return { error: "Invalid request." };

  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not authenticated." };
  const supabase = await createClient();

  const { error } = await supabase.from("homework_grades").upsert(
    {
      submission_id: submissionId,
      grade: typeof grade === "string" && grade.trim() ? Number(grade) : null,
      feedback: typeof feedback === "string" && feedback.trim() ? feedback.trim() : null,
      graded_by: profile.id,
    },
    { onConflict: "submission_id" }
  );

  if (error) return { error: "Could not save grade." };

  // Graded recordings are deleted to keep storage free; the grade, feedback
  // and text answer stay. The function only clears the teacher's own graded
  // submissions, and its paths come from the database, never the form.
  const { data: cleared } = await supabase.rpc("clear_submission_media", { p_submission_id: submissionId });
  const paths = [cleared?.video_url, cleared?.audio_url].filter((p): p is string => Boolean(p));
  if (paths.length > 0) await createAdminClient().storage.from("homework-submissions").remove(paths);

  revalidatePath("/teacher/homework");
  revalidatePath("/student/homework");
}

// RLS (homework_teacher_write) limits these to the teacher's own homework.
export async function updateHomework(_prevState: ActionState, formData: FormData): Promise<ActionState> {
  const homeworkId = formData.get("homeworkId");
  const title = formData.get("title");
  const description = formData.get("description");
  const dueDate = formData.get("dueDate");
  const allowedModes = parseAllowedModes(formData);

  if (typeof homeworkId !== "string" || !homeworkId) return { error: "Invalid homework." };
  if (typeof title !== "string" || !title.trim()) return { error: "Enter a title." };
  if (typeof dueDate !== "string" || !dueDate) return { error: "Set a due date." };
  const dueIso = riyadhInputToIso(dueDate);
  if (!dueIso) return { error: "Set a valid due date." };
  if (allowedModes.length === 0) return { error: "Pick at least one accepted answer type." };

  const profile = await getCurrentProfile();
  if (!profile) return { error: "Not authenticated." };
  const supabase = await createClient();
  const { data: existing } = await supabase.from("homework").select("attachment_url").eq("id", homeworkId).single();
  if (!existing) return { error: "Could not update homework." };

  const image = await uploadHomeworkImage(supabase, profile.id, formData);
  if ("error" in image) return { error: image.error };
  const removeImage = formData.get("removeImage") != null;
  const attachmentUrl = image.path ?? (removeImage ? null : existing.attachment_url);

  const { error } = await supabase
    .from("homework")
    .update({
      title: title.trim(),
      description: typeof description === "string" && description.trim() ? description.trim() : null,
      due_date: dueIso,
      allowed_modes: allowedModes,
      attachment_url: attachmentUrl,
    })
    .eq("id", homeworkId);
  if (error) {
    if (image.path) await supabase.storage.from(ATTACHMENT_BUCKET).remove([image.path]);
    return { error: "Could not update homework." };
  }
  if (existing.attachment_url && existing.attachment_url !== attachmentUrl) {
    await supabase.storage.from(ATTACHMENT_BUCKET).remove([existing.attachment_url]);
  }

  revalidatePath("/teacher/homework");
  revalidatePath("/student/homework");
}

export async function deleteHomework(formData: FormData): Promise<void> {
  const homeworkId = formData.get("homeworkId");
  if (typeof homeworkId !== "string") return;
  const supabase = await createClient();
  const { data: deleted } = await supabase.from("homework").delete().eq("id", homeworkId).select("attachment_url");
  const attachment = deleted?.[0]?.attachment_url;
  if (attachment) await supabase.storage.from(ATTACHMENT_BUCKET).remove([attachment]);
  revalidatePath("/teacher/homework");
  revalidatePath("/student/homework");
}

// One-time: lifts the past-due and already-graded blocks for this student's
// next save only (consumed by the submission trigger).
export async function allowResubmission(formData: FormData): Promise<void> {
  const homeworkId = formData.get("homeworkId");
  const studentId = formData.get("studentId");
  if (typeof homeworkId !== "string" || typeof studentId !== "string") return;
  const profile = await getCurrentProfile();
  if (!profile) return;
  const supabase = await createClient();
  await supabase
    .from("homework_resubmit_grants")
    .upsert({ homework_id: homeworkId, student_id: studentId, granted_by: profile.id }, { onConflict: "homework_id,student_id" });
  revalidatePath("/teacher/homework");
  revalidatePath("/student/homework");
}
