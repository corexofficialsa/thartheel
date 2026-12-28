import Image from "next/image";
import { ArchOutline, TriWave } from "./brand-elements";

// The brand backdrop behind every portal page: the Mirqath symbol large and
// faint in the centre, thin arch lines at the edge and the tri-colour wave
// along the bottom, all see-through so the page content stays readable.
// It stays in view while the page scrolls.
export function PortalBackdrop({ mark = true }: { mark?: boolean }) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 overflow-clip print:hidden"
    >
      <div className="sticky top-0 h-svh w-full">
        {mark && (
          <span className="absolute top-1/2 left-1/2 size-[min(34rem,80vw)] -translate-x-1/2 -translate-y-1/2 opacity-[0.06] dark:opacity-[0.07]">
            <Image
              src="/brand/mirqath-mark.png"
              alt=""
              fill
              sizes="34rem"
              className="object-contain dark:brightness-0 dark:invert"
            />
          </span>
        )}
        <span className="hidden text-light-blue opacity-40 md:block dark:opacity-20">
          <ArchOutline className="top-24 -right-24 bottom-0 w-[20rem]" />
          <ArchOutline className="top-40 -right-12 bottom-0 w-[16rem]" />
          <ArchOutline className="top-56 right-0 bottom-0 w-[12rem]" />
        </span>
        <TriWave className="absolute inset-x-0 bottom-0 h-24 opacity-[0.3] md:h-40 dark:opacity-[0.4]" />
      </div>
    </div>
  );
}

// A short tri-colour wave line, used under portal page titles.
export function WaveLine({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 14"
      className={className}
      fill="none"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M2 4c18-4 38-4 58 0s40 4 58 0" stroke="var(--light-blue)" />
      <path d="M2 8c18-4 38-4 58 0s40 4 58 0" stroke="var(--blue)" />
      <path
        d="M2 12c18-4 38-4 58 0s40 4 58 0"
        stroke="var(--navy)"
        className="dark:stroke-white"
      />
    </svg>
  );
}
