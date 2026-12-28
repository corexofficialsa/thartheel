import Image from "next/image";
import { cn } from "@/lib/utils";

// Graphic elements from the Brand Guide: the arch, the wave and the half
// symbol. They are decoration only, so they are hidden from screen readers.

// A soft wave that joins two sections. `className` sets its colour through
// `text-*` (the wave is filled with currentColor), so it matches the section
// it leads into.
export function WaveDivider({ className, flip }: { className?: string; flip?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 80"
      preserveAspectRatio="none"
      className={cn("block h-10 w-full md:h-16", flip && "rotate-180", className)}
    >
      <path
        fill="currentColor"
        d="M0 48c120-20 240-36 360-30s240 34 360 38 240-18 360-30 240-6 360 10v44H0z"
      />
    </svg>
  );
}

// The arch outline: a tall shape with a round top, drawn as a thin line.
export function ArchOutline({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute rounded-t-full border border-current", className)}
    />
  );
}

// Half of the Mirqath symbol, used large and faint at the edge of a navy
// section. The symbol is navy on transparent, so it is turned white there.
export function HalfSymbol({ className, side = "right" }: { className?: string; side?: "left" | "right" }) {
  return (
    <span
      aria-hidden
      className={cn(
        "pointer-events-none absolute top-1/2 size-[28rem] -translate-y-1/2 opacity-[0.07] md:size-[36rem]",
        side === "right" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2",
        className,
      )}
    >
      <Image src="/brand/mirqath-mark.png" alt="" fill sizes="36rem" className="object-contain brightness-0 invert" />
    </span>
  );
}

// A section label: short blue capitals with a thin line before them.
export function Eyebrow({ children, className, onDark }: { children: React.ReactNode; className?: string; onDark?: boolean }) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", onDark ? "text-light-blue" : "text-highlight", className)}>
      <span aria-hidden className={cn("h-px w-8", onDark ? "bg-light-blue" : "bg-highlight")} />
      {children}
    </p>
  );
}
