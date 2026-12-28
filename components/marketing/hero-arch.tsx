"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useCopy } from "@/components/i18n/lang-provider";

// The hero's brand piece, built from the Brand Guide's own elements instead
// of a photo: a navy arch with fine echoing arch lines that draw themselves
// in, the Mirqath symbol in light blue, the five goals, and a wave at the
// base. A small card beside it shows the halqa size (at most 6 learners).

const W = 400;
const H = 520;
const SPRING = 200; // y where the round top meets the straight sides

function archPath(inset: number) {
  const r = W / 2 - inset;
  return `M${inset} ${H} V${SPRING} A${r} ${r} 0 0 1 ${W - inset} ${SPRING} V${H}`;
}

const ECHOES = [18, 36, 54, 72];

export function HeroArch() {
  const reduce = useReducedMotion();
  const t = useCopy();
  const GOALS = t.arch.goals;

  return (
    <div className="relative mx-auto w-full max-w-[22rem] md:max-w-[25rem]">
      {/* Soft pale arch behind, offset, for depth. */}
      <div aria-hidden className="absolute inset-0 translate-x-3 translate-y-3 rounded-t-full md:translate-x-4 md:translate-y-4 bg-pale-blue dark:bg-secondary" />

      <div className="relative aspect-[400/520] overflow-hidden rounded-t-full bg-navy shadow-lifted dark:ring-1 dark:ring-light-blue/20">
        <svg viewBox={`0 0 ${W} ${H}`} aria-hidden className="absolute inset-0 size-full">
          <defs>
            <radialGradient id="hero-glow" cx="50%" cy="28%" r="60%">
              <stop offset="0%" stopColor="#1767b3" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#01294f" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width={W} height={H} fill="url(#hero-glow)" />
          {ECHOES.map((inset, i) => (
            <motion.path
              key={inset}
              d={archPath(inset)}
              fill="none"
              stroke="#a9d2f5"
              strokeWidth={1}
              strokeOpacity={0.5 - i * 0.1}
              initial={reduce ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.6, delay: 0.2 + i * 0.15, ease: [0.16, 1, 0.3, 1] }}
            />
          ))}
          {/* Wave at the base. */}
          <path
            d={`M0 ${H - 46} C 70 ${H - 70}, 130 ${H - 24}, 200 ${H - 44} S 330 ${H - 68}, ${W} ${H - 44} V${H} H0 Z`}
            fill="#a9d2f5"
            fillOpacity="0.12"
          />
          <path
            d={`M0 ${H - 26} C 80 ${H - 44}, 140 ${H - 8}, 210 ${H - 24} S 340 ${H - 44}, ${W} ${H - 22} V${H} H0 Z`}
            fill="#a9d2f5"
            fillOpacity="0.16"
          />
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pb-[14%] text-center">
          {/* The symbol, tinted light blue through a mask (logo on navy, per the guide). */}
          <motion.span
            aria-hidden
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
            className="block size-28 bg-light-blue [mask:url(/brand/mirqath-mark.png)_center/contain_no-repeat] md:size-32"
          />
          <motion.div
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 w-full"
          >
            <span aria-hidden className="mx-auto block h-px w-16 bg-light-blue/50" />
            <ul className="mt-6 space-y-2 text-[0.7rem] font-semibold tracking-[0.18em] text-light-blue uppercase">
              {[GOALS.slice(0, 3), GOALS.slice(3)].map((row) => (
                <li key={row[0]} className="flex items-center justify-center gap-3">
                  {row.map((goal, i) => (
                    <span key={goal} className="flex items-center gap-3">
                      {i > 0 && <span aria-hidden className="size-1 rounded-full bg-light-blue/50" />}
                      {goal}
                    </span>
                  ))}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* Halqa card: six seats, the most a halqa ever has. */}
      <motion.div
        initial={reduce ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
        className="absolute -bottom-6 -left-2 rounded-xl bg-background px-4 py-3 shadow-lifted ring-1 ring-border md:-left-10"
      >
        <p className="text-[0.65rem] font-semibold tracking-[0.14em] text-highlight uppercase">{t.arch.halqa}</p>
        <div aria-hidden className="mt-2 flex gap-1.5">
          {Array.from({ length: 6 }, (_, i) => (
            <span key={i} className="size-3 rounded-full border border-highlight bg-highlight/15" />
          ))}
        </div>
        <p className="mt-2 text-xs text-muted-foreground">{t.arch.halqaText}</p>
      </motion.div>
    </div>
  );
}
