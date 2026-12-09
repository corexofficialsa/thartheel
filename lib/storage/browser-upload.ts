"use client";

import { createClient } from "@/lib/supabase/client";

// Files go straight from the browser to Storage rather than through a server
// action: server actions cap request bodies (10 MB here), and anything larger
// failed before the action ran, showing Next.js's "This page couldn't load".
// It also keeps file bytes off Vercel. Storage policies still decide who may
// write; the server action then only records the path, checking its folder.

const MB = 1024 * 1024;

// Storage keys reject many characters (spaces, Arabic/Malayalam letters, …).
// Keep a readable ASCII name and the extension.
function safeFileName(name: string) {
  const dot = name.lastIndexOf(".");
  const ext = dot > 0 ? name.slice(dot + 1).toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) : "";
  const base = (dot > 0 ? name.slice(0, dot) : name)
    .normalize("NFKD")
    .replace(/[^A-Za-z0-9._-]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
  return `${base || "file"}${ext ? `.${ext}` : ""}`;
}

export async function uploadToBucket(
  bucket: string,
  ownerId: string,
  file: File,
  maxMb: number
): Promise<{ path: string } | { error: string }> {
  if (file.size > maxMb * MB) return { error: `The file is too large (${(file.size / MB).toFixed(1)} MB). The limit is ${maxMb} MB.` };
  const path = `${ownerId}/${Date.now()}-${safeFileName(file.name)}`;
  const { error } = await createClient()
    .storage.from(bucket)
    .upload(path, file, { contentType: file.type || "application/octet-stream" });
  if (error) return { error: "Could not upload the file. Check your connection and try again." };
  return { path };
}

// For file inputs that still post through a server action: refuse a file over
// the limit in the browser (the form won't submit) instead of letting the
// request exceed the server-action body limit and crash the page.
export function limitFileSize(maxMb: number) {
  return (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    input.setCustomValidity(
      file && file.size > maxMb * MB ? `This file is ${(file.size / MB).toFixed(1)} MB. The limit is ${maxMb} MB.` : ""
    );
    input.reportValidity();
  };
}

const MAX_IMAGE_EDGE = 2000; // still sharp enough to read a mushaf page

// Phone photos are often 4–8 MB and every student downloads them. Shrink to
// at most 2000 px on the long edge as JPEG before the form sends the file,
// then apply the size limit. Formats the browser can't decode (e.g. HEIC
// outside Safari) are left as they are.
export function shrinkImageThenLimit(maxMb: number) {
  const limit = limitFileSize(maxMb);
  return async (event: React.ChangeEvent<HTMLInputElement>) => {
    const input = event.currentTarget;
    const file = input.files?.[0];
    if (file && file.type.startsWith("image/") && file.type !== "image/gif" && file.size > 400 * 1024) {
      try {
        const bitmap = await createImageBitmap(file);
        const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(bitmap.width * scale);
        canvas.height = Math.round(bitmap.height * scale);
        const context = canvas.getContext("2d");
        if (context) {
          context.fillStyle = "#fff"; // transparent PNG areas would turn black in JPEG
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
          const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
          if (blob && blob.size < file.size) {
            const shrunk = new File([blob], file.name.replace(/\.[^.]+$/, "") + ".jpg", { type: "image/jpeg" });
            const transfer = new DataTransfer();
            transfer.items.add(shrunk);
            input.files = transfer.files;
          }
        }
        bitmap.close();
      } catch {
        // Keep the original file.
      }
    }
    limit({ currentTarget: input } as React.ChangeEvent<HTMLInputElement>);
  };
}
