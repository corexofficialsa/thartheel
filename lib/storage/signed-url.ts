import "server-only";
import { createClient } from "@/lib/supabase/server";

// Storage buckets are private; every read goes through a signed URL scoped to
// the caller's own session, so Supabase's storage RLS policy on the object
// (see supabase/migrations/0010_storage.sql) is what actually gates access —
// this just requests the URL, it doesn't grant anything by itself.
export async function createSignedUrl(bucket: string, path: string, expiresInSeconds = 3600): Promise<string | null> {
  const supabase = await createClient();
  const { data, error } = await supabase.storage.from(bucket).createSignedUrl(path, expiresInSeconds);
  if (error || !data) return null;
  return data.signedUrl;
}

// Many paths in one request (a page full of recordings used to make one call
// per file). Returns path → URL; a path that can't be signed maps to null.
export async function createSignedUrls(
  bucket: string,
  paths: string[],
  expiresInSeconds = 3600
): Promise<Map<string, string | null>> {
  const unique = [...new Set(paths)];
  const result = new Map<string, string | null>(unique.map((p) => [p, null]));
  if (unique.length === 0) return result;
  const supabase = await createClient();
  const { data } = await supabase.storage.from(bucket).createSignedUrls(unique, expiresInSeconds);
  for (const item of data ?? []) {
    if (item.path && item.signedUrl && !item.error) result.set(item.path, item.signedUrl);
  }
  return result;
}
