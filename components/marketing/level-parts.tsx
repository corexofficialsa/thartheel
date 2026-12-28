"use client";

import { arabicFont } from "@/lib/fonts";
import { program, type LevelStatus, type ProgramKey } from "@/lib/marketing/levels";
import { cn } from "@/lib/utils";
import { useCopy } from "@/components/i18n/lang-provider";

export function StatusTag({ status, onDark }: { status: LevelStatus; onDark?: boolean }) {
  const t = useCopy();
  return (
    <span
      className={cn(
        "inline-block rounded-sm px-2 py-0.5 text-[0.7rem] font-semibold tracking-[0.06em] uppercase",
        status === "open" && "bg-success/12 text-success",
        status === "later" && (onDark ? "bg-white/10 text-light-blue" : "bg-muted text-muted-foreground"),
        status === "planned" && (onDark ? "border border-light-blue/50 text-light-blue" : "border border-highlight/40 text-highlight"),
      )}
    >
      {t.levels.status[status]}
    </span>
  );
}

export function ProgramName({ programKey, onDark }: { programKey: ProgramKey; onDark?: boolean }) {
  const p = program(programKey);
  return (
    <span className={cn("flex flex-wrap items-baseline gap-x-2 text-sm", onDark ? "text-light-blue" : "text-muted-foreground")}>
      <span dir="rtl" lang="ar" className={cn(arabicFont.className, "text-xl leading-normal", onDark ? "text-white" : "text-foreground")}>
        {p.arabic}
      </span>
      {p.name}
    </span>
  );
}

// The level number set inside a small arch (the brand's arch element).
export function LevelArch({ number, className }: { number: number; className?: string }) {
  return (
    <span
      className={cn(
        "flex size-14 shrink-0 items-center justify-center rounded-t-full bg-navy text-2xl font-semibold text-white dark:bg-primary dark:text-primary-foreground",
        className,
      )}
    >
      {number}
    </span>
  );
}
