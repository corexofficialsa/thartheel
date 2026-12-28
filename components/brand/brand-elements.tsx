import Image from "next/image";
import { cn } from "@/lib/utils";

// Graphic elements from the Brand Guide: the arch, the wave and the half
// symbol. They are decoration only, so they are hidden from screen readers.

// The brand's tri-colour wave: light blue, blue and navy bands that flow
// across the full width. `into` is the colour of the section that follows,
// so the last band blends into it. `flip` turns it upside down for the
// bottom edge of a navy section.
const WAVE_FILL = { navy: "var(--navy)", white: "var(--background)", pale: "var(--pale-blue)" } as const;

export function TriWave({
  className,
  into = "navy",
  flip,
}: {
  className?: string;
  into?: keyof typeof WAVE_FILL;
  flip?: boolean;
}) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 1440 180"
      preserveAspectRatio="none"
      className={cn("block h-16 w-full md:h-28", flip && "rotate-180", className)}
    >
      <path fill="var(--light-blue)" d="M0 70C180 20 360 10 560 50s400 90 600 50 240-70 280-80v160H0z" />
      <path fill="var(--blue)" d="M0 105C200 60 400 55 600 90s420 70 600 35 200-55 240-60v115H0z" />
      <path fill="var(--navy)" d="M0 135C220 100 420 100 620 125s400 45 580 20 210-35 240-40v75H0z" />
      {into !== "navy" && (
        <path fill={WAVE_FILL[into]} d="M0 160C240 140 440 140 640 155s400 25 560 12 200-20 240-22v35H0z" />
      )}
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
