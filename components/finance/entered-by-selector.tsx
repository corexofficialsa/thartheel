"use client";

import { useTransition } from "react";
import { UserRound } from "lucide-react";
import { setEnteredBy } from "@/app/(portal)/finance/ledger/actions";
import { ENTERED_BY, type EnteredBy } from "@/lib/finance/journal";
import { cn } from "@/lib/utils";

// Who is entering journals on this device (the finance team shares a login).
// Saved once; every new entry records this name.
export function EnteredBySelector({ current }: { current: EnteredBy | null }) {
  const [isPending, startTransition] = useTransition();

  function choose(name: EnteredBy) {
    const formData = new FormData();
    formData.set("enteredBy", name);
    startTransition(() => setEnteredBy(formData));
  }

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-2 rounded-xl border px-3 py-2 text-sm print:hidden",
        !current && "border-highlight/60 bg-pale-blue dark:bg-blue/15"
      )}
    >
      <UserRound className="size-4 text-muted-foreground" />
      <span className="text-muted-foreground">{current ? "Entering as" : "Who is entering? Choose before adding entries:"}</span>
      <div className="flex gap-1.5">
        {ENTERED_BY.map((name) => (
          <button
            key={name}
            type="button"
            disabled={isPending}
            onClick={() => choose(name)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
              current === name ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted"
            )}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}
