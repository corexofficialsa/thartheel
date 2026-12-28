import { Eyebrow, HalfSymbol, TriWave } from "@/components/brand/brand-elements";
import { cn } from "@/lib/utils";
import { DisplayText } from "@/components/brand/display-text";
import { Reveal } from "./reveal";

// Inner-page header. Each page picks its own tone and art, so no two pages
// open the same way: pale with the arch, navy with the half symbol, white
// with a line drawing, and so on. Navy heroes end in the tri-colour wave.

type Tone = "pale" | "navy" | "white";

export function PageHero({
  eyebrow,
  title,
  intro,
  tone = "pale",
  art,
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  tone?: Tone;
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  const navy = tone === "navy";
  return (
    <section
      className={cn(
        "relative isolate overflow-hidden",
        tone === "pale" && "bg-pale-blue/70 dark:bg-secondary/40",
        navy && "bg-navy text-white",
      )}
    >
      {navy && <HalfSymbol />}
      {tone === "pale" && !art && <ArchLines className="-right-40 -bottom-40 text-light-blue md:right-[-6rem]" />}
      <div
        className={cn(
          "relative mx-auto grid max-w-7xl gap-12 px-5 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28",
          art && "md:grid-cols-[1.1fr_0.9fr] md:items-center",
        )}
      >
        <Reveal>
          <Eyebrow onDark={navy}>{eyebrow}</Eyebrow>
          <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02]"><DisplayText>{title}</DisplayText></h1>
          {intro && (
            <p className={cn("mt-6 max-w-[54ch] text-lg leading-relaxed", navy ? "text-light-blue" : "text-muted-foreground")}>
              {intro}
            </p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </Reveal>
        {art && <Reveal delay={0.12}>{art}</Reveal>}
      </div>
      {navy && <TriWave flip />}
    </section>
  );
}

// Concentric arch outlines, used large and faint as a background element.
export function ArchLines({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 400" className={cn("pointer-events-none absolute -z-10 size-[34rem]", className)}>
      {[0, 30, 60, 90].map((d) => (
        <path
          key={d}
          d={`M${d} 400V${200} A${200 - d} ${200 - d} 0 0 1 ${400 - d} 200V400`}
          fill="none"
          stroke="currentColor"
          strokeWidth={1}
          strokeOpacity={0.9 - d / 150}
        />
      ))}
    </svg>
  );
}

// Levels: three arches rising in height, one per level.
export function StepsArt() {
  return (
    <div aria-hidden className="mx-auto flex h-72 max-w-sm items-end justify-center gap-4 md:h-80">
      {(["h-[55%]", "h-[77%]", "h-full"] as const).map((height, i) => (
        <div
          key={height}
          className={`flex w-24 flex-col items-center justify-end rounded-t-full border border-light-blue/40 bg-white/5 pb-5 ${height}`}
        >
          <span className="font-display text-4xl text-light-blue">{i + 1}</span>
        </div>
      ))}
    </div>
  );
}

// Roadmap: four arches, the first filled (now), the rest outlined (planned).
export function RoadmapArt({ now, planned }: { now: string; planned: string }) {
  return (
    <div aria-hidden className="mx-auto flex max-w-md items-end justify-center gap-3">
      {[now, planned, planned, planned].map((label, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-3">
          <span
            className={
              i === 0
                ? "aspect-[1/1.6] w-full rounded-t-full bg-navy dark:bg-primary"
                : "aspect-[1/1.6] w-full rounded-t-full border border-dashed border-highlight/50"
            }
          />
          <span className="text-[0.65rem] font-semibold tracking-[0.06em] text-highlight uppercase">
            {i + 1} · {label}
          </span>
        </div>
      ))}
    </div>
  );
}
