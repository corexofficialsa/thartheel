import { PROGRAMS } from "@/lib/registration/student-options";

// The three levels from the official brochure. Programme names (Arabic and
// English) and whether admissions are open come from the registration
// options, so the website and the registration form always agree.

export type ProgramKey = (typeof PROGRAMS)[number]["key"];
export type LevelStatus = "open" | "later" | "planned";

export const STATUS_LABEL: Record<LevelStatus, string> = {
  open: "Admissions open",
  later: "Opens in a future session",
  planned: "Planned, not yet started",
};

export const program = (key: ProgramKey) => PROGRAMS.find((p) => p.key === key)!;
export const statusOf = (key: ProgramKey, planned = false): LevelStatus =>
  planned ? "planned" : program(key).open ? "open" : "later";

export type LevelDetail = { title: string; text?: string };
export type LevelPath = { programKey: ProgramKey; title: string; text: string; planned: boolean };

export type Level = {
  slug: "foundation" | "intermediate" | "advanced";
  number: 1 | 2 | 3;
  level: string;
  title: string;
  summary: string;
  programKey?: ProgramKey;
  details?: LevelDetail[];
  paths?: LevelPath[];
};

export const LEVELS: Level[] = [
  {
    slug: "foundation",
    number: 1,
    level: "Basic",
    title: "Foundation",
    summary: "Arabic letters, Makharij, basic Tajweed and short surahs.",
    programKey: "asas",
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
    slug: "intermediate",
    number: 2,
    level: "Intermediate",
    title: "Accuracy with fluency",
    summary: "Full Tajweed, applied in guided recitation.",
    programKey: "tamkeen",
    details: [
      { title: "Full Tajweed", text: "All the rules, studied and applied." },
      { title: "Guided recitation", text: "Reciting with a mentor who leads." },
      { title: "Individual correction", text: "Feedback for each learner." },
      { title: "Daily tracking", text: "Progress recorded every day." },
      { title: "Weekly quizzes" },
      { title: "Monthly tests" },
    ],
  },
  {
    slug: "advanced",
    number: 3,
    level: "Advanced",
    title: "Two paths",
    summary: "Khatm or Hifz, under mentor supervision.",
    paths: [
      {
        programKey: "khatm",
        title: "Khatm",
        text: "Complete recitation of all 30 juz with correct Tajweed, under mentor supervision.",
        planned: false,
      },
      { programKey: "hifz", title: "Hifz", text: "Structured memorization with daily Muraja'a.", planned: true },
    ],
  },
];

export const levelBySlug = (slug: string) => LEVELS.find((l) => l.slug === slug);
