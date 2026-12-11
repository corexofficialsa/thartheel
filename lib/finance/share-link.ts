import "server-only";
import { createAdminClient } from "@/lib/supabase/admin";

// Token format for the view-only summary link: 43 base64url characters.
export const SHARE_TOKEN_PATTERN = /^[A-Za-z0-9_-]{43}$/;

// True when this token is the currently active share link.
export async function isActiveShareToken(token: string): Promise<boolean> {
  if (!SHARE_TOKEN_PATTERN.test(token)) return false;
  const { data } = await createAdminClient()
    .from("summary_share_links")
    .select("id")
    .eq("token", token)
    .is("revoked_at", null)
    .maybeSingle();
  return Boolean(data);
}
