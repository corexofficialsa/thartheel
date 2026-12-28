"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, ScrollText, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArchOutline } from "@/components/brand/brand-elements";
import { arabicFont } from "@/lib/fonts";
import { LOCATION, RUN_BY } from "@/lib/site";

const FACTS = [
  { icon: CalendarDays, text: "Online, Sunday to Wednesday" },
  { icon: UsersRound, text: "At most 6 learners in each halqa" },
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

          <p dir="rtl" lang="ar" className={`${arabicFont.className} mt-6 text-2xl leading-normal text-highlight md:text-3xl`}>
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

          <ul className="mt-10 grid gap-3 border-t border-border pt-6 sm:grid-cols-3 sm:gap-6">
            {FACTS.map((fact) => (
              <li key={fact.text} className="flex items-start gap-3 text-sm leading-snug">
                <fact.icon className="mt-0.5 size-4 shrink-0 text-highlight" strokeWidth={1.5} />
                {fact.text}
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          className="relative mx-auto w-full max-w-sm md:max-w-none"
        >
          {/* The brand arch: the photo sits inside it, with a thin outline arch offset behind. */}
          <div className="absolute inset-x-6 -top-6 bottom-6 -z-10 rounded-t-full bg-pale-blue dark:bg-secondary" />
          <ArchOutline className="-right-4 -bottom-4 left-4 top-4 text-light-blue" />
          <div className="relative aspect-[3/4] overflow-hidden rounded-t-full shadow-lifted">
            <Image
              src="/hero-quran-stand.jpg"
              alt="An open Qur'an resting on a wooden rehal stand"
              fill
              priority
              sizes="(min-width: 768px) 38vw, 90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/10 to-transparent" />
            <p className="absolute inset-x-0 bottom-0 px-7 pb-7 text-sm leading-relaxed text-white">
              <span className="block font-display text-base tracking-[0.08em]">Small halqas</span>
              <span className="text-light-blue">So every learner is heard and corrected.</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
