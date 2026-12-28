// All public-website text in English and Malayalam (standard, formal
// Malayalam; no colloquial forms). Qur'anic terms are written as they are
// commonly written in Malayalam (മഖ്റജ്, തജ്‌വീദ്, ഹിഫ്ള് ...). The academy
// name stays "Mirqath Quran Academy" in both languages, per the Brand Guide.
// The teaching team should review the Malayalam before launch.

import type { Lang } from "./lang";

const en = {
  langName: "English",
  nav: {
    about: "About",
    levels: "Levels",
    roadmap: "Roadmap",
    faq: "FAQ",
    contact: "Contact",
    login: "Log in",
    register: "Register",
    registerStudent: "Register as a student",
    registerStudentHint: "Start with Al Asas (Level 1)",
    registerTeacher: "Register as a teacher",
    registerTeacherHint: "Apply to teach at the academy",
    openMenu: "Open menu",
    switchTo: "മലയാളം",
    switchLabel: "Read this site in Malayalam",
  },
  runBy: "Run by the RICC Youth Wing",
  location: "Riyadh, Saudi Arabia",
  hero: {
    titleTop: "Quality",
    titleBottom: "before quantity",
    tagline: "Correct Makhraj. Practical Tajweed. Accurate recitation.",
    intro:
      "Mirqath Quran Academy is a Qur'an education initiative giving learners structured, hands-on training in correct recitation.",
    ctaPrimary: "Register as a student",
    ctaSecondary: "Explore the levels",
    facts: ["Online, Sunday to Wednesday", "At most 6 learners in a halqa", "Teachers with a valid Ijazah", "Progress recorded every day"],
  },
  about: {
    eyebrow: "Who we are",
    title: "A Qur'an education initiative in Riyadh",
    body: "Mirqath Quran Academy gives learners structured, hands-on training in correct recitation. Learners are taught in small groups by qualified teachers, one clear step after another.",
    offerEyebrow: "What we offer",
    offer: "Khatm and Hifz under qualified mentors, alongside existing Qur'an study initiatives.",
    facts: [
      { label: "Based in", text: "Riyadh, Saudi Arabia" },
      { label: "Online classes", text: "Sunday to Wednesday" },
      { label: "Run by", text: "The RICC Youth Wing" },
    ],
  },
  goals: {
    eyebrow: "What learners work toward",
    title: "Five goals, in order",
    planned: "Planned",
    items: [
      { title: "Makhraj", text: "The exact point where each letter is formed." },
      { title: "Tajweed", text: "The rules that give every letter its due." },
      { title: "Recitation", text: "Reading aloud, corrected by a mentor." },
      { title: "Khatm", text: "All 30 juz, recited with correct Tajweed." },
      { title: "Hifz", text: "Memorization with daily revision.", planned: true },
    ],
  },
  path: {
    eyebrow: "The Mirqath Path",
    title: "Where we are going, and how",
    visionLabel: "Vision",
    vision: "To become a trusted model for structured, quality Qur'an learning across Saudi Arabia and the wider GCC.",
    missionLabel: "Mission",
    mission: "To help learners excel in Makhraj, Tajweed, recitation, Khatm and Hifz, guided by qualified teachers.",
    pillars: [
      { title: "Qualified teachers", text: "Every teacher holds a valid Ijazah." },
      { title: "Individual attention", text: "Each learner is heard and corrected." },
      { title: "Scientific sequence", text: "One clear step after another." },
      { title: "Close tracking", text: "Progress recorded every day." },
    ],
  },
  levels: {
    eyebrow: "Levels",
    title: "Three levels, one clear path",
    intro:
      "Every learner starts at the right level and moves up one step at a time. Admissions are open for Level 1; the other levels open in future sessions.",
    levelWord: "Level",
    seeDetails: "See the details",
    registerForLevel: "Register for this level",
    status: { open: "Admissions open", later: "Opens in a future session", planned: "Planned, not yet started" },
  },
  values: {
    eyebrow: "Our values",
    title: "Growing with responsibility",
    items: [
      { title: "Quality before quantity", text: "A few learners, taught well." },
      { title: "Amanah", text: "Teaching the Qur'an is a trust." },
      { title: "Accountability", text: "Regular visits and reports." },
      { title: "Individual attention", text: "Every learner is heard." },
      { title: "Qualified mentorship", text: "Teachers with a valid Ijazah." },
      { title: "Transparency", text: "Progress you can see." },
    ],
  },
  roadmap: {
    eyebrow: "Roadmap",
    title: "Starting small, on purpose",
    intro: "We are in the first phase now. The later phases are planned and have not started yet.",
    pageIntro:
      "We are in the first phase now: two halqas with a small first batch. The later phases are planned and have not started yet.",
    now: "Now",
    planned: "Planned",
    phaseWord: "Phase",
    phases: [
      { title: "Pilot execution", text: "Two halqas with a small first batch, before we scale." },
      { title: "Age-group expansion", text: "Juniors (ages 9–15) and Kids (ages 3–8)." },
      { title: "Hifz and scholarships", text: "Wider Hifz pathways and sponsored scholarships." },
      { title: "GCC expansion", text: "Online learning for Malayali communities in the GCC." },
    ],
  },
  beyond: {
    eyebrow: "Beyond the academy",
    text: "Mirqath aims to grow beyond classrooms into an institution that fully supports work in Qur'an recitation, Tajweed and memorization, and steps in where the need is seen.",
  },
  steps: {
    eyebrow: "Getting started",
    title: "Getting started takes minutes",
    items: [
      { title: "Register", text: "Choose student or teacher and fill in your details. Students also record a short recitation of an ayah." },
      { title: "Admin review", text: "An admin reviews every registration before approving it, usually within a day or two." },
      { title: "Start learning", text: "Log in, get placed in a classroom, and join your first live class." },
    ],
  },
  faq: {
    eyebrow: "Questions",
    title: "Frequently asked",
    updated: "Last updated",
    items: [
      {
        q: "Who can register right now?",
        a: "Admissions are currently open for Level 1, Al Asas (الأساس). The other levels open in future sessions, and female enrollments are currently closed.",
      },
      {
        q: "How does registration work?",
        a: "Fill in four short steps: your details, a quick self-assessment with a short recitation of an ayah, your preferred class time, and your password. Our finance team then confirms your registration fee, an admin reviews your registration, and you'll receive your login link.",
      },
      { q: "How much is the registration fee?", a: "The current fee is shown on the last step of the registration form, before you submit." },
      {
        q: "When are classes held?",
        a: "Classes are online, four days a week, Sunday to Wednesday, at 5:30 AM, 8:00 PM or 9:00 PM. Batches are assigned based on your choice, the Ustad's availability and batch capacity, and timings may shift slightly with prayer times.",
      },
      {
        q: "How do classes and homework work?",
        a: "Classes are live and online. Join from your portal with one click and your attendance is recorded automatically. Homework can be answered with text, audio or video, right in the browser, and your teacher grades it there.",
      },
      {
        q: "Do I need to install an app?",
        a: "No. The portal works in any modern browser on your phone or computer. On Android, you can also add it to your home screen from Chrome's menu (Install app) to use it like an app.",
      },
      {
        q: "I forgot my password. What do I do?",
        a: "Use “Forgot password?” on the log in page. We'll email your username and a link to set a new password.",
      },
      { q: "How can I contact the academy?", a: "Email {email}, or once you're registered, use Support in your portal's chat." },
    ],
  },
  cta: {
    eyebrow: "Work with us",
    title: "Join us as a student, a partner or a supporter",
    body: "We welcome learners, parents, sponsors and Qur'anic initiatives. Registration takes a few minutes, and an admin reviews every new account.",
    student: "Register as a student",
    teacher: "Register as a teacher",
  },
  footer: {
    links: {
      studentRegistration: "Student registration",
      teacherRegistration: "Teacher registration",
      staffLogin: "Staff log in",
      privacy: "Privacy",
      terms: "Terms & Conditions",
    },
    copyEmail: "Copy email address",
    rights: "All rights reserved.",
  },
  pages: {
    aboutEyebrow: "About us",
    aboutIntro: "A Qur'an education initiative giving learners structured, hands-on training in correct recitation. Run by the RICC Youth Wing.",
    contactEyebrow: "Contact",
    contactTitle: "Work with us",
    contactIntro: "We welcome learners, parents, sponsors and Qur'anic initiatives. Call, email, or register below.",
    homeLinksLabel: "More about the academy",
    homeLinks: [
      { href: "/about", label: "About us", text: "Vision, mission and values" },
      { href: "/levels", label: "Levels", text: "All three levels in detail" },
      { href: "/roadmap", label: "Roadmap", text: "Where we are, and what is planned" },
      { href: "/faq", label: "Questions", text: "Registration, classes and fees" },
    ],
  },
  arch: { goals: ["Makhraj", "Tajweed", "Recitation", "Khatm", "Hifz"], halqa: "One halqa", halqaText: "At most 6 learners" },
};

export type SiteCopy = typeof en;

const ml: SiteCopy = {
  langName: "മലയാളം",
  nav: {
    about: "ഞങ്ങളെക്കുറിച്ച്",
    levels: "തലങ്ങൾ",
    roadmap: "ഭാവി പദ്ധതികൾ",
    faq: "സംശയങ്ങൾ",
    contact: "ബന്ധപ്പെടുക",
    login: "ലോഗിൻ",
    register: "രജിസ്റ്റർ ചെയ്യുക",
    registerStudent: "വിദ്യാർത്ഥിയായി രജിസ്റ്റർ ചെയ്യുക",
    registerStudentHint: "അൽ അസാസിൽ (തലം 1) ആരംഭിക്കുക",
    registerTeacher: "അധ്യാപകനായി രജിസ്റ്റർ ചെയ്യുക",
    registerTeacherHint: "അക്കാദമിയിൽ അധ്യാപനത്തിന് അപേക്ഷിക്കുക",
    openMenu: "മെനു തുറക്കുക",
    switchTo: "English",
    switchLabel: "Read this site in English",
  },
  runBy: "RICC യൂത്ത് വിങ്ങിന്റെ നേതൃത്വത്തിൽ",
  location: "റിയാദ്, സൗദി അറേബ്യ",
  hero: {
    titleTop: "എണ്ണത്തേക്കാൾ",
    titleBottom: "ഗുണമേന്മ",
    tagline: "കൃത്യമായ മഖ്റജ്. പ്രായോഗിക തജ്‌വീദ്. തെറ്റില്ലാത്ത പാരായണം.",
    intro:
      "ശരിയായ ഖുർആൻ പാരായണത്തിൽ പഠിതാക്കൾക്ക് ചിട്ടയായതും പ്രായോഗികവുമായ പരിശീലനം നൽകുന്ന ഖുർആൻ വിദ്യാഭ്യാസ സംരംഭമാണ് Mirqath Quran Academy.",
    ctaPrimary: "വിദ്യാർത്ഥിയായി രജിസ്റ്റർ ചെയ്യുക",
    ctaSecondary: "തലങ്ങൾ കാണുക",
    facts: [
      "ഓൺലൈൻ ക്ലാസുകൾ, ഞായർ മുതൽ ബുധൻ വരെ",
      "ഒരു ഹൽഖയിൽ പരമാവധി 6 പഠിതാക്കൾ",
      "സാധുവായ ഇജാസയുള്ള അധ്യാപകർ",
      "പുരോഗതി ദിവസവും രേഖപ്പെടുത്തുന്നു",
    ],
  },
  about: {
    eyebrow: "ഞങ്ങൾ ആരാണ്",
    title: "റിയാദിലെ ഒരു ഖുർആൻ വിദ്യാഭ്യാസ സംരംഭം",
    body: "ശരിയായ പാരായണത്തിൽ പഠിതാക്കൾക്ക് ചിട്ടയായതും പ്രായോഗികവുമായ പരിശീലനം Mirqath Quran Academy നൽകുന്നു. യോഗ്യരായ അധ്യാപകർ ചെറിയ സംഘങ്ങളിലായി, വ്യക്തമായ ഘട്ടങ്ങളിലൂടെ പഠിപ്പിക്കുന്നു.",
    offerEyebrow: "ഞങ്ങൾ നൽകുന്നത്",
    offer: "നിലവിലുള്ള ഖുർആൻ പഠന സംരംഭങ്ങൾക്കൊപ്പം, യോഗ്യരായ മാർഗദർശികളുടെ കീഴിൽ ഖത്മും ഹിഫ്ളും.",
    facts: [
      { label: "ആസ്ഥാനം", text: "റിയാദ്, സൗദി അറേബ്യ" },
      { label: "ഓൺലൈൻ ക്ലാസുകൾ", text: "ഞായർ മുതൽ ബുധൻ വരെ" },
      { label: "നടത്തിപ്പ്", text: "RICC യൂത്ത് വിങ്" },
    ],
  },
  goals: {
    eyebrow: "പഠിതാക്കളുടെ ലക്ഷ്യങ്ങൾ",
    title: "അഞ്ച് ലക്ഷ്യങ്ങൾ, ക്രമമായി",
    planned: "ആസൂത്രണത്തിൽ",
    items: [
      { title: "മഖ്റജ്", text: "ഓരോ അക്ഷരവും ഉച്ചരിക്കപ്പെടുന്ന കൃത്യമായ സ്ഥാനം." },
      { title: "തജ്‌വീദ്", text: "ഓരോ അക്ഷരത്തിനും അതിന്റെ അവകാശം നൽകുന്ന നിയമങ്ങൾ." },
      { title: "പാരായണം", text: "ഉറക്കെ ഓതുക; മാർഗദർശി തിരുത്തി നൽകുന്നു." },
      { title: "ഖത്മ്", text: "ശരിയായ തജ്‌വീദോടെ 30 ജുസ്ഉകളും." },
      { title: "ഹിഫ്ള്", text: "ദിവസേനയുള്ള ആവർത്തനത്തോടെ മനഃപാഠം.", planned: true },
    ],
  },
  path: {
    eyebrow: "Mirqath പാത",
    title: "ഞങ്ങളുടെ ലക്ഷ്യവും മാർഗവും",
    visionLabel: "ദർശനം",
    vision: "സൗദി അറേബ്യയിലും ഗൾഫ് മേഖലയിലും ചിട്ടയായതും ഗുണമേന്മയുള്ളതുമായ ഖുർആൻ പഠനത്തിന്റെ വിശ്വസനീയ മാതൃകയാകുക.",
    missionLabel: "ദൗത്യം",
    mission: "യോഗ്യരായ അധ്യാപകരുടെ മാർഗനിർദേശത്തിൽ മഖ്റജ്, തജ്‌വീദ്, പാരായണം, ഖത്മ്, ഹിഫ്ള് എന്നിവയിൽ മികവ് നേടാൻ പഠിതാക്കളെ സഹായിക്കുക.",
    pillars: [
      { title: "യോഗ്യരായ അധ്യാപകർ", text: "എല്ലാ അധ്യാപകർക്കും സാധുവായ ഇജാസയുണ്ട്." },
      { title: "വ്യക്തിഗത ശ്രദ്ധ", text: "ഓരോ പഠിതാവിനെയും കേൾക്കുകയും തിരുത്തുകയും ചെയ്യുന്നു." },
      { title: "ശാസ്ത്രീയ ക്രമം", text: "ഒന്നിനു പിറകെ ഒന്നായി വ്യക്തമായ ഘട്ടങ്ങൾ." },
      { title: "സൂക്ഷ്മ നിരീക്ഷണം", text: "പുരോഗതി ദിവസവും രേഖപ്പെടുത്തുന്നു." },
    ],
  },
  levels: {
    eyebrow: "തലങ്ങൾ",
    title: "മൂന്ന് തലങ്ങൾ, ഒരു വ്യക്തമായ പാത",
    intro:
      "ഓരോ പഠിതാവും അനുയോജ്യമായ തലത്തിൽ ആരംഭിച്ച് ഘട്ടംഘട്ടമായി മുന്നേറുന്നു. ഒന്നാം തലത്തിലേക്കുള്ള പ്രവേശനം ആരംഭിച്ചിരിക്കുന്നു; മറ്റു തലങ്ങൾ വരും സെഷനുകളിൽ ആരംഭിക്കും.",
    levelWord: "തലം",
    seeDetails: "വിശദാംശങ്ങൾ കാണുക",
    registerForLevel: "ഈ തലത്തിലേക്ക് രജിസ്റ്റർ ചെയ്യുക",
    status: { open: "പ്രവേശനം ആരംഭിച്ചു", later: "വരും സെഷനിൽ ആരംഭിക്കും", planned: "ആസൂത്രണത്തിൽ, ആരംഭിച്ചിട്ടില്ല" },
  },
  values: {
    eyebrow: "ഞങ്ങളുടെ മൂല്യങ്ങൾ",
    title: "ഉത്തരവാദിത്വമുള്ള വളർച്ച",
    items: [
      { title: "എണ്ണത്തേക്കാൾ ഗുണമേന്മ", text: "കുറച്ച് പഠിതാക്കൾ, മികച്ച രീതിയിൽ പഠിപ്പിക്കപ്പെടുന്നു." },
      { title: "അമാനത്ത്", text: "ഖുർആൻ പഠിപ്പിക്കൽ ഒരു വിശ്വസ്ത ഉത്തരവാദിത്വമാണ്." },
      { title: "ഉത്തരവാദിത്വം", text: "പതിവ് സന്ദർശനങ്ങളും റിപ്പോർട്ടുകളും." },
      { title: "വ്യക്തിഗത ശ്രദ്ധ", text: "ഓരോ പഠിതാവിനെയും കേൾക്കുന്നു." },
      { title: "യോഗ്യമായ മാർഗദർശനം", text: "സാധുവായ ഇജാസയുള്ള അധ്യാപകർ." },
      { title: "സുതാര്യത", text: "വ്യക്തമായി കാണാവുന്ന പുരോഗതി." },
    ],
  },
  roadmap: {
    eyebrow: "ഭാവി പദ്ധതികൾ",
    title: "ബോധപൂർവം, ചെറുതായി തുടങ്ങുന്നു",
    intro: "ഞങ്ങൾ ഇപ്പോൾ ഒന്നാം ഘട്ടത്തിലാണ്. തുടർന്നുള്ള ഘട്ടങ്ങൾ ആസൂത്രണത്തിലാണ്; അവ ഇതുവരെ ആരംഭിച്ചിട്ടില്ല.",
    pageIntro:
      "ഞങ്ങൾ ഇപ്പോൾ ഒന്നാം ഘട്ടത്തിലാണ്: ചെറിയ ആദ്യ ബാച്ചുമായി രണ്ട് ഹൽഖകൾ. തുടർന്നുള്ള ഘട്ടങ്ങൾ ആസൂത്രണത്തിലാണ്; അവ ഇതുവരെ ആരംഭിച്ചിട്ടില്ല.",
    now: "ഇപ്പോൾ",
    planned: "ആസൂത്രണത്തിൽ",
    phaseWord: "ഘട്ടം",
    phases: [
      { title: "പ്രാഥമിക നിർവഹണം", text: "വിപുലീകരിക്കുന്നതിനു മുമ്പ്, ചെറിയ ആദ്യ ബാച്ചുമായി രണ്ട് ഹൽഖകൾ." },
      { title: "പ്രായവിഭാഗങ്ങളിലേക്കുള്ള വിപുലീകരണം", text: "ജൂനിയേഴ്സ് (9–15 വയസ്സ്), കിഡ്സ് (3–8 വയസ്സ്)." },
      { title: "ഹിഫ്ളും സ്കോളർഷിപ്പുകളും", text: "കൂടുതൽ ഹിഫ്ള് പഠന പാതകളും സ്പോൺസർ ചെയ്യപ്പെടുന്ന സ്കോളർഷിപ്പുകളും." },
      { title: "ഗൾഫ് മേഖലയിലേക്കുള്ള വിപുലീകരണം", text: "ഗൾഫിലെ മലയാളി സമൂഹങ്ങൾക്കായി ഓൺലൈൻ പഠനം." },
    ],
  },
  beyond: {
    eyebrow: "അക്കാദമിക്കപ്പുറം",
    text: "ക്ലാസ്മുറികൾക്കപ്പുറം വളർന്ന്, ഖുർആൻ പാരായണം, തജ്‌വീദ്, മനഃപാഠം എന്നീ മേഖലകളിലെ പ്രവർത്തനങ്ങളെ പൂർണമായി പിന്തുണയ്ക്കുകയും ആവശ്യമുള്ളിടത്ത് ഇടപെടുകയും ചെയ്യുന്ന ഒരു സ്ഥാപനമായി മാറുക എന്നതാണ് Mirqath-ന്റെ ലക്ഷ്യം.",
  },
  steps: {
    eyebrow: "ആരംഭിക്കാൻ",
    title: "ആരംഭിക്കാൻ ഏതാനും മിനിറ്റുകൾ മതി",
    items: [
      {
        title: "രജിസ്റ്റർ ചെയ്യുക",
        text: "വിദ്യാർത്ഥിയോ അധ്യാപകനോ എന്ന് തിരഞ്ഞെടുത്ത് വിവരങ്ങൾ നൽകുക. വിദ്യാർത്ഥികൾ ഒരു ആയത്തിന്റെ ചെറിയ പാരായണവും റെക്കോർഡ് ചെയ്യണം.",
      },
      { title: "അഡ്മിൻ പരിശോധന", text: "ഓരോ രജിസ്ട്രേഷനും അംഗീകരിക്കുന്നതിനു മുമ്പ് ഒരു അഡ്മിൻ പരിശോധിക്കുന്നു; സാധാരണയായി ഒന്നോ രണ്ടോ ദിവസത്തിനകം." },
      { title: "പഠനം ആരംഭിക്കുക", text: "ലോഗിൻ ചെയ്യുക, ഒരു ക്ലാസ്റൂമിൽ ചേർക്കപ്പെടുക, ആദ്യത്തെ തത്സമയ ക്ലാസിൽ പങ്കെടുക്കുക." },
    ],
  },
  faq: {
    eyebrow: "സംശയങ്ങൾ",
    title: "പതിവ് ചോദ്യങ്ങൾ",
    updated: "അവസാനം പുതുക്കിയത്",
    items: [
      {
        q: "ഇപ്പോൾ ആർക്കെല്ലാം രജിസ്റ്റർ ചെയ്യാം?",
        a: "ഒന്നാം തലമായ അൽ അസാസിലേക്കാണ് (الأساس) ഇപ്പോൾ പ്രവേശനം. മറ്റു തലങ്ങൾ വരും സെഷനുകളിൽ ആരംഭിക്കും. വനിതകൾക്കുള്ള പ്രവേശനം നിലവിൽ ലഭ്യമല്ല.",
      },
      {
        q: "രജിസ്ട്രേഷൻ എങ്ങനെയാണ്?",
        a: "നാല് ചെറിയ ഘട്ടങ്ങൾ പൂരിപ്പിക്കുക: നിങ്ങളുടെ വിവരങ്ങൾ, ഒരു ആയത്തിന്റെ ചെറിയ പാരായണം ഉൾപ്പെടുന്ന സ്വയം വിലയിരുത്തൽ, ഇഷ്ടമുള്ള ക്ലാസ് സമയം, പാസ്‌വേഡ്. തുടർന്ന് ഞങ്ങളുടെ ധനകാര്യ വിഭാഗം രജിസ്ട്രേഷൻ ഫീസ് സ്ഥിരീകരിക്കുകയും ഒരു അഡ്മിൻ രജിസ്ട്രേഷൻ പരിശോധിക്കുകയും ചെയ്ത ശേഷം നിങ്ങൾക്ക് ലോഗിൻ ലിങ്ക് ലഭിക്കും.",
      },
      { q: "രജിസ്ട്രേഷൻ ഫീസ് എത്രയാണ്?", a: "നിലവിലെ ഫീസ്, സമർപ്പിക്കുന്നതിനു മുമ്പ് രജിസ്ട്രേഷൻ ഫോമിന്റെ അവസാന ഘട്ടത്തിൽ കാണിക്കുന്നതാണ്." },
      {
        q: "ക്ലാസുകൾ എപ്പോഴാണ്?",
        a: "ക്ലാസുകൾ ഓൺലൈനായി, ആഴ്ചയിൽ നാല് ദിവസം, ഞായർ മുതൽ ബുധൻ വരെ, രാവിലെ 5:30, രാത്രി 8:00, അല്ലെങ്കിൽ രാത്രി 9:00 എന്നീ സമയങ്ങളിൽ നടക്കുന്നു. നിങ്ങളുടെ തിരഞ്ഞെടുപ്പ്, ഉസ്താദിന്റെ സൗകര്യം, ബാച്ചിലെ ഒഴിവ് എന്നിവ അനുസരിച്ചാണ് ബാച്ചുകൾ നിശ്ചയിക്കുന്നത്. നമസ്കാര സമയങ്ങൾക്കനുസരിച്ച് സമയത്തിൽ ചെറിയ മാറ്റങ്ങൾ ഉണ്ടാകാം.",
      },
      {
        q: "ക്ലാസുകളും ഹോംവർക്കും എങ്ങനെയാണ്?",
        a: "ക്ലാസുകൾ തത്സമയവും ഓൺലൈനുമാണ്. പോർട്ടലിൽ നിന്ന് ഒറ്റ ക്ലിക്കിൽ ക്ലാസിൽ പ്രവേശിക്കാം; ഹാജർ സ്വയം രേഖപ്പെടുത്തപ്പെടും. ഹോംവർക്കിന് ടെക്സ്റ്റ്, ഓഡിയോ, വീഡിയോ എന്നിവയിലൂടെ ബ്രൗസറിൽ നിന്ന് തന്നെ ഉത്തരം നൽകാം; അധ്യാപകൻ അവിടെത്തന്നെ മൂല്യനിർണയം നടത്തുന്നു.",
      },
      {
        q: "ഏതെങ്കിലും ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്യേണ്ടതുണ്ടോ?",
        a: "ഇല്ല. ഫോണിലോ കമ്പ്യൂട്ടറിലോ ഉള്ള ഏത് ആധുനിക ബ്രൗസറിലും പോർട്ടൽ പ്രവർത്തിക്കും. ആൻഡ്രോയിഡിൽ, Chrome മെനുവിലെ (Install app) വഴി ഹോം സ്ക്രീനിൽ ചേർത്ത് ഒരു ആപ്പ് പോലെ ഉപയോഗിക്കാനും കഴിയും.",
      },
      {
        q: "പാസ്‌വേഡ് മറന്നുപോയി. എന്തുചെയ്യണം?",
        a: "ലോഗിൻ പേജിലെ “Forgot password?” ഉപയോഗിക്കുക. നിങ്ങളുടെ യൂസർനെയിമും പുതിയ പാസ്‌വേഡ് സജ്ജീകരിക്കാനുള്ള ലിങ്കും ഞങ്ങൾ ഇമെയിലായി അയയ്ക്കുന്നതാണ്.",
      },
      {
        q: "അക്കാദമിയുമായി എങ്ങനെ ബന്ധപ്പെടാം?",
        a: "{email} എന്ന വിലാസത്തിൽ ഇമെയിൽ അയയ്ക്കുക. രജിസ്റ്റർ ചെയ്ത ശേഷം പോർട്ടലിലെ ചാറ്റിലുള്ള Support വഴിയും ബന്ധപ്പെടാം.",
      },
    ],
  },
  cta: {
    eyebrow: "ഞങ്ങളോടൊപ്പം ചേരുക",
    title: "വിദ്യാർത്ഥിയായോ പങ്കാളിയായോ പിന്തുണക്കാരനായോ ഞങ്ങളോടൊപ്പം ചേരുക",
    body: "പഠിതാക്കളെയും രക്ഷിതാക്കളെയും സ്പോൺസർമാരെയും ഖുർആൻ സംരംഭങ്ങളെയും ഞങ്ങൾ സ്വാഗതം ചെയ്യുന്നു. രജിസ്ട്രേഷന് ഏതാനും മിനിറ്റുകൾ മതി; ഓരോ പുതിയ അക്കൗണ്ടും ഒരു അഡ്മിൻ പരിശോധിക്കുന്നു.",
    student: "വിദ്യാർത്ഥിയായി രജിസ്റ്റർ ചെയ്യുക",
    teacher: "അധ്യാപകനായി രജിസ്റ്റർ ചെയ്യുക",
  },
  footer: {
    links: {
      studentRegistration: "വിദ്യാർത്ഥി രജിസ്ട്രേഷൻ",
      teacherRegistration: "അധ്യാപക രജിസ്ട്രേഷൻ",
      staffLogin: "സ്റ്റാഫ് ലോഗിൻ",
      privacy: "സ്വകാര്യതാ നയം",
      terms: "നിബന്ധനകളും വ്യവസ്ഥകളും",
    },
    copyEmail: "ഇമെയിൽ വിലാസം പകർത്തുക",
    rights: "സർവാവകാശങ്ങളും നിക്ഷിപ്തം.",
  },
  pages: {
    aboutEyebrow: "ഞങ്ങളെക്കുറിച്ച്",
    aboutIntro:
      "ശരിയായ പാരായണത്തിൽ പഠിതാക്കൾക്ക് ചിട്ടയായതും പ്രായോഗികവുമായ പരിശീലനം നൽകുന്ന ഒരു ഖുർആൻ വിദ്യാഭ്യാസ സംരംഭം. RICC യൂത്ത് വിങ്ങിന്റെ നേതൃത്വത്തിൽ പ്രവർത്തിക്കുന്നു.",
    contactEyebrow: "ബന്ധപ്പെടുക",
    contactTitle: "ഞങ്ങളോടൊപ്പം ചേരുക",
    contactIntro:
      "പഠിതാക്കളെയും രക്ഷിതാക്കളെയും സ്പോൺസർമാരെയും ഖുർആൻ സംരംഭങ്ങളെയും ഞങ്ങൾ സ്വാഗതം ചെയ്യുന്നു. ഫോൺ വഴിയോ ഇമെയിൽ വഴിയോ ബന്ധപ്പെടുക, അല്ലെങ്കിൽ താഴെ രജിസ്റ്റർ ചെയ്യുക.",
    homeLinksLabel: "അക്കാദമിയെക്കുറിച്ച് കൂടുതൽ",
    homeLinks: [
      { href: "/about", label: "ഞങ്ങളെക്കുറിച്ച്", text: "ദർശനം, ദൗത്യം, മൂല്യങ്ങൾ" },
      { href: "/levels", label: "തലങ്ങൾ", text: "മൂന്ന് തലങ്ങളും വിശദമായി" },
      { href: "/roadmap", label: "ഭാവി പദ്ധതികൾ", text: "ഇപ്പോഴത്തെ ഘട്ടവും ആസൂത്രണം ചെയ്തവയും" },
      { href: "/faq", label: "സംശയങ്ങൾ", text: "രജിസ്ട്രേഷൻ, ക്ലാസുകൾ, ഫീസ്" },
    ],
  },
  arch: { goals: ["മഖ്റജ്", "തജ്‌വീദ്", "പാരായണം", "ഖത്മ്", "ഹിഫ്ള്"], halqa: "ഒരു ഹൽഖ", halqaText: "പരമാവധി 6 പഠിതാക്കൾ" },
};

export const SITE_COPY: Record<Lang, SiteCopy> = { en, ml };
