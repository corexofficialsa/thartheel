import Link from "next/link";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { AnimatedNumber } from "@/components/animated-number";
import { Card, CardContent } from "@/components/ui/card";
import { ArchOutline } from "@/components/brand/brand-elements";
import { cn } from "@/lib/utils";

export function StatCard({
  icon: Icon,
  label,
  value,
  suffix,
  href,
  className,
}: {
  icon: LucideIcon;
  label: string;
  value: number | string;
  suffix?: string;
  href?: string;
  className?: string;
}) {
  const content = (
    <Card
      className={cn(
        "relative h-full overflow-hidden",
        href && "hover:-translate-y-0.5 hover:border-highlight/40 hover:shadow-lifted",
        className
      )}
    >
      <ArchOutline className="-right-5 -bottom-14 h-32 w-20 text-light-blue opacity-80 dark:opacity-30" />
      <ArchOutline className="right-1 -bottom-14 h-24 w-12 text-light-blue opacity-60 dark:opacity-20" />
      <CardContent className="relative flex h-full flex-col justify-between gap-4 @[14rem]/card:gap-6">
        <div className="flex items-center justify-between gap-2 text-muted-foreground">
          <span className="flex min-w-0 items-center gap-2 text-[0.8rem] @[14rem]/card:text-sm">
            <Icon className="size-4 shrink-0" />
            {label}
          </span>
          {href && (
            <ArrowUpRight className="size-4 opacity-0 transition-all duration-300 group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:opacity-100" />
          )}
        </div>
        <p className="font-display text-[2rem] leading-none text-navy @[14rem]/card:text-[2.5rem] dark:text-white">
          {typeof value === "number" ? <AnimatedNumber value={value} suffix={suffix} /> : value}
        </p>
      </CardContent>
    </Card>
  );

  return href ? (
    <Link href={href} className="block rounded-2xl outline-none focus-visible:ring-3 focus-visible:ring-ring">
      {content}
    </Link>
  ) : (
    content
  );
}
