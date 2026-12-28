import type { Lang } from "@/lib/i18n/lang";
import { PROGRAMS } from "@/lib/registration/student-options";

// The three levels from the official brochure. Programme names (Arabic and
// English) and whether admissions are open come from the registration
// options, so the website and the registration form always agree.

export type ProgramKey = (typeof PROGRAMS)[number]["key"];
export type LevelStatus = "open" | "later" | "planned";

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

type LevelText = Pick<Level, "level" | "title" | "summary" | "details"> & { paths?: { title: string; text: string }[] };

// Structure (numbers, programmes, which paths are planned) is shared; only
// the words change between English and Malayalam.
const STRUCTURE = [
  { slug: "foundation", number: 1, programKey: "asas" },
  { slug: "intermediate", number: 2, programKey: "tamkeen" },
  {
    slug: "advanced",
    number: 3,
    paths: [
      { programKey: "khatm", planned: false },
      { programKey: "hifz", planned: true },
    ],
  },
] as const;

const TEXT: Record<Lang, LevelText[]> = {
  en: [
    {
      level: "Basic",
      title: "Foundation",
      summary: "Arabic letters, Makharij, basic Tajweed and short surahs.",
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
      level: "Intermediate",
      title: "Accuracy with fluency",
      summary: "Full Tajweed, applied in guided recitation.",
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
      level: "Advanced",
      title: "Two paths",
      summary: "Khatm or Hifz, under mentor supervision.",
      paths: [
        { title: "Khatm", text: "Complete recitation of all 30 juz with correct Tajweed, under mentor supervision." },
        { title: "Hifz", text: "Structured memorization with daily Muraja'a." },
      ],
    },
  ],
  ml: [
    {
      level: "പ്രാരംഭം",
      title: "അടിസ്ഥാനം",
      summary: "അറബി അക്ഷരങ്ങൾ, മഖാരിജ്, അടിസ്ഥാന തജ്‌വീദ്, ചെറിയ സൂറത്തുകൾ.",
      details: [
        { title: "ഖാഇദ മദനിയ്യ", text: "ഒറ്റ അക്ഷരങ്ങൾ മുതൽ ചേർന്ന വാക്കുകൾ വരെ." },
        { title: "അറബി അക്ഷരങ്ങൾ", text: "ഓരോ അക്ഷരവും, അതിന്റെ എല്ലാ രൂപങ്ങളിലും." },
        { title: "മഖാരിജ് പരിശീലനം", text: "ഓരോ അക്ഷരവും അതിന്റെ ശരിയായ സ്ഥാനത്തുനിന്ന്." },
        { title: "അടിസ്ഥാന തജ്‌വീദ്", text: "ആദ്യത്തെ അനിവാര്യ നിയമങ്ങൾ, ഉറക്കെ ഓതി." },
        { title: "ചെറിയ സൂറത്തുകൾ", text: "അക്ഷരങ്ങളും നിയമങ്ങളും പ്രയോഗത്തിൽ." },
        { title: "തെറ്റുതിരുത്തൽ", text: "തെറ്റുകൾ ഓരോന്നായി തിരുത്തുന്നു." },
      ],
    },
    {
      level: "മധ്യമം",
      title: "കൃത്യതയും ഒഴുക്കും",
      summary: "സമ്പൂർണ തജ്‌വീദ്, മാർഗദർശിയോടൊപ്പമുള്ള പാരായണത്തിൽ പ്രയോഗിക്കുന്നു.",
      details: [
        { title: "സമ്പൂർണ തജ്‌വീദ്", text: "എല്ലാ നിയമങ്ങളും, പഠിച്ചും പ്രയോഗിച്ചും." },
        { title: "മാർഗദർശിത പാരായണം", text: "മാർഗദർശി നയിക്കുന്ന പാരായണം." },
        { title: "വ്യക്തിഗത തിരുത്തൽ", text: "ഓരോ പഠിതാവിനും പ്രത്യേകം നിർദേശങ്ങൾ." },
        { title: "ദൈനംദിന നിരീക്ഷണം", text: "പുരോഗതി ദിവസവും രേഖപ്പെടുത്തുന്നു." },
        { title: "പ്രതിവാര ക്വിസുകൾ" },
        { title: "പ്രതിമാസ പരീക്ഷകൾ" },
      ],
    },
    {
      level: "ഉന്നതം",
      title: "രണ്ട് പാതകൾ",
      summary: "മാർഗദർശിയുടെ മേൽനോട്ടത്തിൽ ഖത്മ് അല്ലെങ്കിൽ ഹിഫ്ള്.",
      paths: [
        { title: "ഖത്മ്", text: "മാർഗദർശിയുടെ മേൽനോട്ടത്തിൽ, ശരിയായ തജ്‌വീദോടെ 30 ജുസ്ഉകളും പൂർണമായി പാരായണം ചെയ്യൽ." },
        { title: "ഹിഫ്ള്", text: "ദിവസേനയുള്ള മുറാജഅയോടെ ചിട്ടയായ മനഃപാഠം." },
      ],
    },
  ],
};

export function levelsFor(lang: Lang): Level[] {
  return STRUCTURE.map((st, i) => {
    const text = TEXT[lang][i];
    return {
      slug: st.slug,
      number: st.number,
      level: text.level,
      title: text.title,
      summary: text.summary,
      programKey: "programKey" in st ? st.programKey : undefined,
      details: text.details,
      paths:
        "paths" in st
          ? st.paths.map((p, j) => ({ programKey: p.programKey, planned: p.planned, title: text.paths![j].title, text: text.paths![j].text }))
          : undefined,
    };
  });
}

export const LEVELS = levelsFor("en");
