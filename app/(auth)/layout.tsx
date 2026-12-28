import Link from "next/link";
import { LogoFull } from "@/components/brand/logo-mark";
import { PortalBackdrop } from "@/components/brand/portal-backdrop";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="paper-grain relative flex min-h-svh flex-col items-center justify-center gap-8 bg-[radial-gradient(50rem_25rem_at_50%_-10%,color-mix(in_oklch,var(--highlight)_12%,transparent),transparent_70%)] p-4 pb-28 md:p-6 md:pb-40">
      {/* The logo is already shown above the form, so the backdrop leaves it out. */}
      <PortalBackdrop mark={false} />
      <Link href="/" aria-label="Mirqath Quran Academy — home" className="relative">
        <LogoFull priority className="w-40 md:w-44" />
      </Link>
      <main id="main" className="relative w-full max-w-sm has-[[data-wide]]:max-w-xl">
        {children}
      </main>
    </div>
  );
}
