import { WaveLine } from "@/components/brand/portal-backdrop";
import { cn } from "@/lib/utils";

// The one page title treatment for every portal page: a serif display
// heading in the brand font (Mirqath Display), a tri-colour wave line, an optional small eyebrow above it, a measured-width description,
// and an optional actions slot aligned to the right on wide screens.
export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  className,
}: {
  title: React.ReactNode;
  description?: React.ReactNode;
  eyebrow?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-4 pb-2 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="min-w-0">
        {eyebrow && (
          <p className="eyebrow mb-3 flex items-center gap-3 text-highlight">
            <span aria-hidden className="h-px w-8 bg-highlight" />
            {eyebrow}
          </p>
        )}
        <h1 className="font-display text-[1.85rem] leading-[1.08] text-navy md:text-[2.5rem] dark:text-white">
          {title}
        </h1>
        <WaveLine className="mt-3 h-3.5 w-24" />
        {description && <p className="mt-3 max-w-[62ch] text-[0.95rem] text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </header>
  );
}
