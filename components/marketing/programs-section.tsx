import { PROGRAMS } from "@/lib/registration/student-options";
import { Eyebrow } from "@/components/brand/brand-elements";
import { arabicFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

// The three levels from the brochure. Programme names and which are open come
// from the registration options, so the home page and the registration form
// always agree. Level 3 (Advanced) has two paths: Khatm and Hifz.
const program = (key: (typeof PROGRAMS)[number]["key"]) => PROGRAMS.find((p) => p.key === key)!;

type Status = "open" | "later" | "planned";

const STATUS_LABEL: Record<Status, string> = {
  open: "Admissions open",
  later: "Opens in a future session",
  planned: "Planned, not yet started",
};

function StatusTag({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "rounded-sm px-2 py-0.5 text-[0.7rem] font-semibold tracking-[0.06em] uppercase",
        status === "open" && "bg-success/12 text-success",
        status === "later" && "bg-muted text-muted-foreground",
        status === "planned" && "border border-highlight/40 text-highlight",
      )}
    >
      {STATUS_LABEL[status]}
    </span>
  );
}

const statusOf = (key: (typeof PROGRAMS)[number]["key"], planned = false): Status =>
  planned ? "planned" : program(key).open ? "open" : "later";

const LEVELS = [
  {
    number: "1",
    level: "Basic",
    title: "Foundation",
    summary: "Arabic letters, Makharij, basic Tajweed and short surahs.",
    programKey: "asas" as const,
    details: [
      { title: "Qaida Madaniyya", text: "From single letters to joined words." },
      { title: "Arabic letters", text: "Every letter, in every form." },
      { title: "Makharij training", text: "Each letter from its correct point." },
      { title: "Basic Tajweed", text: "The first essential rules, read aloud." },
      { title: "Short surahs", text: "Letters and rules put into practice." },
      { title: "Error correction", text: "Mistakes corrected, one by one." },
    ],
  },
  {
    number: "2",
    level: "Intermediate",
    title: "Accuracy with fluency",
    summary: "Full Tajweed, applied in guided recitation.",
    programKey: "tamkeen" as const,
    details: [
      { title: "Full Tajweed", text: "All the rules, studied and applied." },
      { title: "Guided recitation", text: "Reciting with a mentor who leads." },
      { title: "Individual correction", text: "Feedback for each learner." },
      { title: "Daily tracking", text: "Progress recorded every day." },
      { title: "Weekly quizzes" },
      { title: "Monthly tests" },
    ],
  },
];

const ADVANCED_PATHS = [
  {
    programKey: "khatm" as const,
    title: "Khatm",
    text: "Complete recitation of all 30 juz with correct Tajweed, under mentor supervision.",
    planned: false,
  },
  {
    programKey: "hifz" as const,
    title: "Hifz",
    text: "Structured memorization with daily Muraja'a.",
    planned: true,
  },
];

function ProgramName({ programKey }: { programKey: (typeof PROGRAMS)[number]["key"] }) {
  const p = program(programKey);
  return (
    <span className="flex flex-wrap items-baseline gap-x-2 text-sm text-muted-foreground">
      <span dir="rtl" lang="ar" className={`${arabicFont.className} text-xl leading-normal text-foreground`}>
        {p.arabic}
      </span>
      {p.name}
    </span>
  );
}

export function ProgramsSection() {
  return (
    <section id="programs" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-20 md:px-6 md:py-24">
      <Reveal className="max-w-2xl">
        <Eyebrow>Levels</Eyebrow>
        <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">Three levels, one clear path</h2>
        <p className="mt-4 max-w-[58ch] text-muted-foreground">
          Every learner starts at the right level and moves up one step at a time. Admissions are open for Level 1;
          the other levels open in future sessions.
        </p>
      </Reveal>

      <ol className="mt-12 space-y-6">
        {LEVELS.map((lvl, i) => (
          <Reveal as="li" key={lvl.number} delay={i * 0.06} className="@container rounded-2xl border border-border p-6 md:p-10">
            <div className="grid gap-8 @3xl:grid-cols-[0.8fr_1.2fr] @3xl:gap-12">
              <div>
                <div className="flex items-center gap-4">
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-t-full bg-navy text-2xl font-semibold text-white dark:bg-primary dark:text-primary-foreground">
                    {lvl.number}
                  </span>
                  <div>
                    <p className="eyebrow text-highlight">Level {lvl.number} · {lvl.level}</p>
                    <h3 className="mt-1 text-2xl font-semibold">{lvl.title}</h3>
                  </div>
                </div>
                <p className="mt-5 leading-relaxed text-muted-foreground">{lvl.summary}</p>
                <div className="mt-5 space-y-2">
                  <ProgramName programKey={lvl.programKey} />
                  <StatusTag status={statusOf(lvl.programKey)} />
                </div>
              </div>
              <ul className="grid gap-x-8 gap-y-5 self-start grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))]">
                {lvl.details.map((d) => (
                  <li key={d.title} className="border-l-2 border-light-blue pl-4">
                    <p className="font-semibold">{d.title}</p>
                    {"text" in d && d.text && <p className="mt-0.5 text-sm text-muted-foreground">{d.text}</p>}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}

        <Reveal as="li" delay={0.12} className="rounded-2xl bg-pale-blue/70 p-6 md:p-10 dark:bg-secondary/40">
          <div className="flex items-center gap-4">
            <span className="flex size-14 shrink-0 items-center justify-center rounded-t-full bg-navy text-2xl font-semibold text-white dark:bg-primary dark:text-primary-foreground">
              3
            </span>
            <div>
              <p className="eyebrow text-highlight">Level 3 · Advanced</p>
              <h3 className="mt-1 text-2xl font-semibold">Two paths</h3>
            </div>
          </div>
          <div className="mt-8 grid gap-4 grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]">
            {ADVANCED_PATHS.map((path) => (
              <div key={path.title} className="@container flex flex-col rounded-xl bg-background p-6 dark:bg-card">
                <h4 className="text-xl font-semibold">{path.title}</h4>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{path.text}</p>
                <div className="mt-5 flex flex-col gap-2 @sm:flex-row @sm:items-center @sm:justify-between">
                  <ProgramName programKey={path.programKey} />
                  <StatusTag status={statusOf(path.programKey, path.planned)} />
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </ol>
    </section>
  );
}
