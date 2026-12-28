"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { GraduationCap, LogIn, Menu, UserPlus, Users } from "lucide-react";
import { LogoMark } from "@/components/brand/logo-mark";
import { ThemeToggle } from "@/components/theme-toggle";
import { useCopy } from "@/components/i18n/lang-provider";
import { LangToggle } from "@/components/i18n/lang-toggle";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";


export function MarketingNav() {
  const router = useRouter();
  const t = useCopy();
  const NAV_LINKS = [
    { href: "/about", label: t.nav.about },
    { href: "/levels", label: t.nav.levels },
    { href: "/roadmap", label: t.nav.roadmap },
    { href: "/faq", label: t.nav.faq },
    { href: "/contact", label: t.nav.contact },
  ];
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Closing the sheet (React state) and next/link's own click handling
  // (async — it fetches the RSC payload before committing the route) were
  // two independent systems racing on the same click, and in production
  // builds specifically the navigation sometimes lost that race and just
  // silently did nothing (worse on touch/Android). Taking the click over
  // completely and driving both from one place removes the race outright.
  function navigateFromSheet(href: string) {
    return (event: React.MouseEvent) => {
      event.preventDefault();
      setMobileOpen(false);
      router.push(href);
    };
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 md:bg-background/80 md:backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 md:px-10">
        <Link href="/" className="flex min-w-0 shrink-0 items-center gap-2 md:mr-6">
          <LogoMark className="size-9" />
          <span lang="en" className="font-display text-[0.8rem] tracking-[0.06em] whitespace-nowrap sm:text-base">Mirqath Quran Academy</span>
        </Link>

        <nav data-nav-links className="hidden items-center gap-6 lg:flex xl:gap-7">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={cn(
                "relative py-2 text-sm whitespace-nowrap transition-colors hover:text-foreground",
                isActive(link.href)
                  ? "font-medium text-foreground after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:bg-highlight"
                  : "text-muted-foreground",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <LangToggle />
          <ThemeToggle />
          <Button variant="ghost" nativeButton={false} render={<Link href="/login" />}>
            <LogIn className="size-4" /> {t.nav.login}
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="default" />}>
              <UserPlus className="size-4" /> {t.nav.register}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="min-w-56">
              <DropdownMenuItem render={<Link href="/register/student" />} className="gap-2">
                <GraduationCap className="size-4" />
                <span>
                  <span className="block font-medium">{t.nav.registerStudent}</span>
                  <span className="block text-xs text-muted-foreground">{t.nav.registerStudentHint}</span>
                </span>
              </DropdownMenuItem>
              <DropdownMenuItem render={<Link href="/register/teacher" />} className="gap-2">
                <Users className="size-4" />
                <span>
                  <span className="block font-medium">{t.nav.registerTeacher}</span>
                  <span className="block text-xs text-muted-foreground">{t.nav.registerTeacherHint}</span>
                </span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div data-nav-menu className="flex items-center gap-1 lg:hidden">
          <span className="flex items-center md:hidden">
            <ThemeToggle />
          </span>
          <Button variant="ghost" size="icon" onClick={() => setMobileOpen(true)} aria-label={t.nav.openMenu}>
            <Menu className="size-5" />
          </Button>
        </div>
      </div>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="right" className="w-72">
          <SheetHeader>
            <SheetTitle>Mirqath Quran Academy</SheetTitle>
          </SheetHeader>
          <div className="flex flex-col gap-1 px-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={navigateFromSheet(link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center rounded-lg px-3 text-base hover:bg-secondary hover:text-foreground",
                  isActive(link.href) ? "bg-secondary font-medium text-foreground" : "text-muted-foreground",
                )}
              >
                {link.label}
              </Link>
            ))}
            <LangToggle className="min-h-11 justify-start px-3 text-base" />
            <div className="my-2 h-px bg-border" />
            <Link
              href="/register/student"
              onClick={navigateFromSheet("/register/student")}
              className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium hover:bg-secondary"
            >
              {t.nav.registerStudent}
            </Link>
            <Link
              href="/register/teacher"
              onClick={navigateFromSheet("/register/teacher")}
              className="flex min-h-11 items-center rounded-lg px-3 text-base font-medium hover:bg-secondary"
            >
              {t.nav.registerTeacher}
            </Link>
            <Link
              href="/login"
              onClick={navigateFromSheet("/login")}
              className="mt-2 flex min-h-11 items-center justify-center rounded-lg bg-primary px-3 text-base font-medium text-primary-foreground"
            >
              {t.nav.login}
            </Link>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  );
}
