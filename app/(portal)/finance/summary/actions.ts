"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { getCurrentProfile } from "@/lib/auth/session";
import { createClient } from "@/lib/supabase/server";

export type ShareLinkResult = { ok: true } | { ok: false; error: string };

async function requireFinanceOrAdmin() {
  const profile = await getCurrentProfile();
  if (!profile || profile.status !== "active" || (profile.role !== "finance" && profile.role !== "admin")) return null;
  return profile;
}

// Replaces the view-only summary link: the old one stops working at once.
export async function createShareLink(): Promise<ShareLinkResult> {
  const profile = await requireFinanceOrAdmin();
  if (!profile) return { ok: false, error: "Only finance or admin can manage this link." };
  const supabase = await createClient();
  const now = new Date().toISOString();
  const { error: revokeError } = await supabase.from("summary_share_links").update({ revoked_at: now }).is("revoked_at", null);
  if (revokeError) return { ok: false, error: "Could not replace the link." };
  const token = randomBytes(32).toString("base64url");
  const { error } = await supabase.from("summary_share_links").insert({ token, created_by: profile.id });
  if (error) return { ok: false, error: "Could not create the link." };
  revalidatePath("/finance/summary");
  return { ok: true };
}

// Turns the link off; it shows "not found" until a new one is made.
export async function revokeShareLink(): Promise<ShareLinkResult> {
  const profile = await requireFinanceOrAdmin();
  if (!profile) return { ok: false, error: "Only finance or admin can manage this link." };
  const supabase = await createClient();
  const { error } = await supabase
    .from("summary_share_links")
    .update({ revoked_at: new Date().toISOString() })
    .is("revoked_at", null);
  if (error) return { ok: false, error: "Could not turn off the link." };
  revalidatePath("/finance/summary");
  return { ok: true };
}
