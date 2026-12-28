import { Eyebrow, HalfSymbol, TriWave } from "@/components/brand/brand-elements";
import { cn } from "@/lib/utils";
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
          <h1 className="mt-5 font-display text-[clamp(2.4rem,6vw,4.75rem)] leading-[1.02]">{title}</h1>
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

// How we teach: a halqa drawn as six seats around the teacher.
export function HalqaArt() {
  const seats = Array.from({ length: 6 }, (_, i) => {
    const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
    return { x: 50 + Math.cos(a) * 38, y: 50 + Math.sin(a) * 38 };
  });
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[22rem]">
      <svg viewBox="0 0 100 100" className="absolute inset-0 size-full text-light-blue">
        <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1.5 1.5" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="currentColor" strokeWidth="0.3" />
        {seats.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r="5" fill="var(--background)" stroke="var(--blue)" strokeWidth="0.6" />
        ))}
      </svg>
      <span className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 bg-navy [mask:url(/brand/mirqath-mark.png)_center/contain_no-repeat] dark:bg-light-blue" />
      <p className="absolute inset-x-0 -bottom-2 text-center text-xs font-semibold tracking-[0.14em] text-highlight uppercase">
        One teacher · at most 6 learners
      </p>
    </div>
  );
}

// Roadmap: four arches, the first filled (now), the rest outlined (planned).
export function RoadmapArt() {
  return (
    <div aria-hidden className="mx-auto flex max-w-md items-end justify-center gap-3">
      {["Now", "Planned", "Planned", "Planned"].map((label, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-3">
          <span
            className={
              i === 0
                ? "aspect-[1/1.6] w-full rounded-t-full bg-navy dark:bg-primary"
                : "aspect-[1/1.6] w-full rounded-t-full border border-dashed border-highlight/50"
            }
          />
          <span className="text-[0.65rem] font-semibold tracking-[0.12em] text-highlight uppercase">
            {i + 1} · {label}
          </span>
        </div>
      ))}
    </div>
  );
}
