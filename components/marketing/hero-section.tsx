"use client";

import Image from "next/image";
import { DisplayText } from "@/components/brand/display-text";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarDays, ClipboardCheck, ScrollText, UsersRound } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TriWave } from "@/components/brand/brand-elements";
import { arabicFont } from "@/lib/fonts";
import { useCopy } from "@/components/i18n/lang-provider";

const FACT_ICONS = [CalendarDays, UsersRound, ScrollText, ClipboardCheck];


// Full-width home hero: a light, blue-tinted Qur'an photograph behind a big
// centred "Quality before quantity", ending in the brand's tri-colour wave.
export function HeroSection() {
  const reduce = useReducedMotion();
  const t = useCopy();
  const FACTS = t.hero.facts.map((text, i) => ({ text, icon: FACT_ICONS[i] }));
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] as const },
  });

  return (
    <section className="relative isolate overflow-hidden bg-pale-blue dark:bg-navy">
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
          className="object-cover object-[50%_60%] opacity-55 brightness-[1.6] grayscale dark:opacity-25 dark:brightness-100"
        />
      </motion.div>
      {/* Brand-blue tint over the photo. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-blue/45 mix-blend-color" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_50%_42%,rgb(255_255_255/0.92),rgb(227_238_250/0.55)_60%,rgb(227_238_250/0.2))] dark:bg-[radial-gradient(ellipse_70%_60%_at_50%_42%,rgb(1_41_79/0.85),rgb(1_26_51/0.7)_60%,rgb(1_26_51/0.5))]"
      />

      <div className="mx-auto flex min-h-[calc(100svh-4rem-4rem)] max-w-7xl flex-col items-center justify-center px-5 pt-8 pb-6 text-center md:min-h-[calc(100svh-4rem-7rem)] md:px-10 md:pt-6">
        <motion.p {...rise(0)} className="eyebrow text-highlight">
          {t.runBy} · {t.location}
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
          className="mt-3 font-display text-[clamp(2.75rem,8.5vw,7.25rem)] leading-[0.95] text-navy dark:text-white"
        >
          <DisplayText>{t.hero.titleTop}</DisplayText>
          <br />
          <DisplayText>{t.hero.titleBottom}</DisplayText>
        </motion.h1>

        <motion.p {...rise(0.28)} className="mt-8 text-lg font-medium text-highlight md:text-2xl">
          {t.hero.tagline}
        </motion.p>

        <motion.p {...rise(0.34)} className="mt-4 max-w-[46ch] text-base leading-relaxed text-muted-foreground md:text-lg">
          {t.hero.intro}
        </motion.p>

        <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="h-12 rounded-xl px-7 text-base" nativeButton={false} render={<Link href="/register/student" />}>
            {t.hero.ctaPrimary} <ArrowRight className="size-4" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-12 rounded-xl bg-white/70 px-7 text-base backdrop-blur-sm"
            nativeButton={false}
            render={<Link href="/levels" />}
          >
            {t.hero.ctaSecondary}
          </Button>
        </motion.div>

        <motion.ul
          {...rise(0.5)}
          className="mt-12 grid w-full max-w-5xl grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-x-8 gap-y-4 border-t border-navy/10 pt-8 dark:border-white/15"
        >
          {FACTS.map((fact) => (
            <li key={fact.text} className="flex items-center justify-center gap-2.5 text-sm font-medium text-navy dark:text-white">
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
