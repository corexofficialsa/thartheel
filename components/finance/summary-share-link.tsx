"use client";

import { useState, useTransition } from "react";
import { Link2, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { CopyButton } from "@/components/common/copy-button";
import { Button } from "@/components/ui/button";
import { createShareLink, revokeShareLink, type ShareLinkResult } from "@/app/(portal)/finance/summary/actions";

// The view-only summary link (no login). Anyone with the link can see the
// summary, so it can be replaced (old one stops working) or turned off.
export function SummaryShareLink({ url }: { url: string | null }) {
  const [isPending, startTransition] = useTransition();
  const [confirmingNew, setConfirmingNew] = useState(false);

  function run(action: () => Promise<ShareLinkResult>, done: string) {
    startTransition(async () => {
      const result = await action();
      setConfirmingNew(false);
      if (result.ok) toast.success(done);
      else toast.error(result.error);
    });
  }

  return (
    <div className="space-y-3 rounded-xl border bg-card p-4 print:hidden">
      <div className="flex items-start gap-3">
        <Link2 className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
        <div className="space-y-1">
          <p className="text-sm font-medium">View-only link (no login)</p>
          <p className="text-xs text-muted-foreground">
            Opens only this summary. Anyone who has the link can see it, so share it with care. If it reaches the wrong
            person, make a new link and the old one stops working.
          </p>
        </div>
      </div>

      {url ? (
        <div className="flex items-center gap-1 rounded-lg border bg-muted/40 px-3 py-2">
          <code className="min-w-0 flex-1 truncate text-xs">{url}</code>
          <CopyButton value={url} label="Copy link" />
        </div>
      ) : (
        <p className="text-sm text-muted-foreground">The link is off.</p>
      )}

      <div className="flex flex-wrap gap-2">
        {url && confirmingNew ? (
          <>
            <Button size="sm" disabled={isPending} onClick={() => run(createShareLink, "New link created. The old one no longer works.")}>
              {isPending ? "Working..." : "Yes, replace the link"}
            </Button>
            <Button size="sm" variant="ghost" disabled={isPending} onClick={() => setConfirmingNew(false)}>
              Cancel
            </Button>
          </>
        ) : (
          <Button
            size="sm"
            variant={url ? "outline" : "default"}
            disabled={isPending}
            onClick={() => (url ? setConfirmingNew(true) : run(createShareLink, "Link created."))}
          >
            <RefreshCw className="size-3.5" /> {url ? "Make a new link" : "Create link"}
          </Button>
        )}
        {url && !confirmingNew && (
          <Button size="sm" variant="ghost" disabled={isPending} onClick={() => run(revokeShareLink, "Link turned off.")}>
            Turn off
          </Button>
        )}
      </div>
    </div>
  );
}
