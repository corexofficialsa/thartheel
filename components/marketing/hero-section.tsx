"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, ClipboardCheck, ScrollText, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TriWave } from "@/components/brand/brand-elements";
import { arabicFont } from "@/lib/fonts";
import { LOCATION, RUN_BY } from "@/lib/site";

const FACTS = [
  { icon: CalendarDays, text: "Online, Sunday to Wednesday" },
  { icon: UsersRound, text: "At most 6 learners in a halqa" },
  { icon: ScrollText, text: "Teachers with a valid Ijazah" },
  { icon: ClipboardCheck, text: "Progress recorded every day" },
];

// Full-width home hero: a light, blue-tinted Qur'an photograph behind a big
// centred "Quality before quantity", ending in the brand's tri-colour wave.
export function HeroSection() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="relative isolate overflow-hidden bg-pale-blue">
      {/* Photo, washed into the brand's pale blue so it reads light. */}
      <motion.div
        aria-hidden
        className="absolute inset-0 -z-10"
        initial={reduce ? false : { scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image
          src="/brand/hero-quran.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[50%_60%] opacity-55 brightness-[1.6] grayscale"
        />
      </motion.div>
      {/* Brand-blue tint over the photo. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-blue/45 mix-blend-color" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_42%,rgb(255_255_255/0.92),rgb(227_238_250/0.55)_60%,rgb(227_238_250/0.2))]"
      />

      <div className="mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col items-center justify-center px-5 pt-20 pb-10 text-center md:px-10 md:pt-28">
        <motion.p {...rise(0)} className="eyebrow text-highlight">
          {RUN_BY} · {LOCATION}
        </motion.p>

        <motion.p
          {...rise(0.08)}
          dir="rtl"
          lang="ar"
          className={`${arabicFont.className} mt-6 text-2xl leading-normal text-highlight md:text-4xl`}
        >
          أكاديمية مرقات للقرآن
        </motion.p>

        <motion.h1
          {...rise(0.16)}
          className="mt-3 font-display text-[clamp(2.75rem,10vw,8.5rem)] leading-[0.95] tracking-[0.02em] text-navy"
        >
          Quality
          <br />
          before quantity
        </motion.h1>

        <motion.p {...rise(0.28)} className="mt-8 text-lg font-medium text-highlight md:text-2xl">
          Correct Makhraj. Practical Tajweed. Accurate recitation.
        </motion.p>

        <motion.p {...rise(0.34)} className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          Mirqath Quran Academy is a Qur&apos;an education initiative giving learners structured, hands-on training in
          correct recitation.
        </motion.p>

        <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="h-12 rounded-xl px-7 text-base" nativeButton={false} render={<Link href="/register/student" />}>
            Register as a student <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-xl bg-white/70 px-7 text-base backdrop-blur-sm"
            nativeButton={false}
            render={<Link href="/levels" />}
          >
            Explore the levels
          </Button>
        </motion.div>

        <motion.ul
          {...rise(0.5)}
          className="mt-16 grid w-full max-w-5xl grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-x-8 gap-y-4 border-t border-navy/10 pt-8"
        >
          {FACTS.map((fact) => (
            <li key={fact.text} className="flex items-center justify-center gap-2.5 text-sm font-medium text-navy">
              <fact.icon className="size-4 shrink-0 text-highlight" strokeWidth={1.5} />
              {fact.text}
            </li>
          ))}
        </motion.ul>
      </div>

      <TriWave into="white" />
    </section>
  );
}
