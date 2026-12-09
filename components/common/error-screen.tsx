"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";

// Shown instead of Next.js's bare "This page couldn't load" when a page or
// action fails, with a way to retry and a way out.
export function ErrorScreen({ error, retry, homeHref }: { error: unknown; retry: () => void; homeHref: string }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[60svh] max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <AlertTriangle className="size-6" />
      </span>
      <div className="space-y-1">
        <h1 className="text-lg font-semibold">Something went wrong</h1>
        <p className="text-sm text-muted-foreground">
          This is usually a weak connection. Try again; if it keeps happening, send a screenshot of this page to the admin.
        </p>
      </div>
      <div className="flex gap-2">
        <Button onClick={() => retry()}>
          <RotateCcw className="size-4" /> Try again
        </Button>
        <Button variant="outline" nativeButton={false} render={<Link href={homeHref} />}>
          Go home
        </Button>
      </div>
    </div>
  );
}
