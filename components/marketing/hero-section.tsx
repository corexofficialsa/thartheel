"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, ClipboardCheck, ScrollText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { arabicFont } from "@/lib/fonts";
import { LOCATION, RUN_BY } from "@/lib/site";
import { HeroArch } from "./hero-arch";

const FACTS = [
  { icon: CalendarDays, text: "Online, Sunday to Wednesday" },
  { icon: ClipboardCheck, text: "Progress recorded every day" },
  { icon: ScrollText, text: "Every teacher holds a valid Ijazah" },
];

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-14 px-4 pt-14 pb-20 md:grid-cols-[1.15fr_0.85fr] md:items-center md:px-6 md:pt-20 md:pb-28">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <p className="eyebrow text-highlight">
            {RUN_BY} · {LOCATION}
          </p>

          <p dir="rtl" lang="ar" className={`${arabicFont.className} mt-6 text-left text-2xl leading-normal text-highlight md:text-3xl`}>
            أكاديمية مرقات للقرآن
          </p>

          <h1 className="mt-2 font-display text-[2.6rem] leading-[1.02] md:text-[4.25rem]">
            Quality before quantity
          </h1>

          <p className="mt-5 text-lg font-medium text-highlight md:text-xl">
            Correct Makhraj. Practical Tajweed. Accurate recitation.
          </p>

          <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            Mirqath Quran Academy is a Qur&apos;an education initiative giving learners structured, hands-on training
            in correct recitation.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" className="h-11 rounded-xl px-6 text-base" nativeButton={false} render={<Link href="/register/student" />}>
              Register as a student <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-11 rounded-xl px-6 text-base"
              nativeButton={false}
              render={<Link href="/register/teacher" />}
            >
              Register as a teacher
            </Button>
          </div>

          <p className="mt-5 text-sm text-muted-foreground">
            Already registered?{" "}
            <Link href="/login" className="font-medium text-highlight underline underline-offset-4">
              Log in
            </Link>
          </p>

          <ul className="mt-10 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-4 border-t border-border pt-6 sm:gap-6">
            {FACTS.map((fact) => (
              <li key={fact.text} className="flex items-start gap-3 text-sm leading-snug">
                <fact.icon className="mt-0.5 size-4 shrink-0 text-highlight" strokeWidth={1.5} />
                {fact.text}
              </li>
            ))}
          </ul>
        </motion.div>

        <div className="pb-6 md:pb-0">
          <HeroArch />
        </div>
      </div>
    </section>
  );
}
