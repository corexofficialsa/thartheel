import { CalendarCheck, MessageCircle, Mic2, ShieldCheck, Trophy, Video } from "lucide-react";
import { Eyebrow } from "@/components/brand/brand-elements";
import { Reveal } from "./reveal";

const FEATURES = [
  {
    title: "Live classes",
    description: "Join scheduled classes with one click, with attendance logged automatically as you join.",
    icon: Video,
  },
  {
    title: "Audio & video homework",
    description: "Record spoken or video answers right in the browser — no extra apps to install.",
    icon: Mic2,
  },
  {
    title: "Phase tracking",
    description: "Progress through the syllabus is tracked step by step, visible to students and parents alike.",
    icon: CalendarCheck,
  },
  {
    title: "Direct teacher chat",
    description: "Ask questions and get feedback straight from your assigned teacher, inside the portal.",
    icon: MessageCircle,
  },
  {
    title: "Attendance leaderboard",
    description: "Top students are recognized for consistent attendance and strong results.",
    icon: Trophy,
  },
  {
    title: "Admin-approved onboarding",
    description: "Every account is reviewed before activation, keeping every classroom safe and verified.",
    icon: ShieldCheck,
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:py-24 md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:px-10">
        <Reveal className="md:sticky md:top-24 md:self-start">
          <Eyebrow>The learning portal</Eyebrow>
          <h2 className="mt-4 font-display text-[2rem] leading-[1.1] md:text-[2.75rem]">
            Everything a classroom needs, nothing it doesn&apos;t
          </h2>
          <p className="mt-4 max-w-[40ch] text-muted-foreground">One calm portal for students, teachers, and admins.</p>
        </Reveal>

        <div className="grid gap-x-8 grid-cols-[repeat(auto-fit,minmax(min(100%,15rem),1fr))]">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 2) * 0.08}>
              <div className="h-full border-t border-border py-7">
                <feature.icon className="size-6 text-highlight" strokeWidth={1.5} />
                <h3 className="mt-4 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
