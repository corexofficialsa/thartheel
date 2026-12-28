"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoMark } from "@/components/brand/logo-mark";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { UnreadCounts } from "@/lib/notifications/counts";
import { TriWave } from "@/components/brand/brand-elements";
import { ayahFont } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import { getActiveHref, getNavItems, ROLE_LABEL } from "./nav-config";
import { UnreadBadge } from "./unread-badge";
import type { UserRole } from "@/lib/supabase/types";

export function AppSidebar({ role, unread }: { role: UserRole; unread: UnreadCounts }) {
  const pathname = usePathname();
  const items = getNavItems(role);
  const activeHref = getActiveHref(items, pathname);

  return (
    <Sidebar collapsible="none" className="sticky top-0 hidden h-svh border-r border-sidebar-border md:flex print:hidden">
      <SidebarHeader className="px-5 pt-6 pb-4">
        <Link href={items[0]?.href ?? "/"} className="flex items-center gap-3">
          <LogoMark className="size-10" />
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[1.05rem] text-navy dark:text-white">Mirqath</span>
            <span className="font-display text-[0.7rem] text-highlight">Quran Academy</span>
          </span>
        </Link>
      </SidebarHeader>
      <SidebarContent className="px-2">
        <SidebarGroup>
          <SidebarGroupLabel className="eyebrow px-3 text-[11px] text-highlight">
            {ROLE_LABEL[role]} portal
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="gap-0.5">
              {items.map((item) => {
                const active = item.href === activeHref;
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      render={<Link href={item.href} />}
                      isActive={active}
                      className={cn(
                        "relative h-9 gap-3 rounded-lg px-3 text-[0.9rem] text-sidebar-foreground/75 hover:text-sidebar-foreground",
                        "data-active:bg-card data-active:font-medium data-active:text-sidebar-foreground data-active:shadow-soft",
                        "before:absolute before:top-2 before:bottom-2 before:left-0 before:w-[3px] before:rounded-full before:bg-highlight before:opacity-0 before:transition-opacity data-active:before:opacity-100"
                      )}
                    >
                      <item.icon />
                      <span>{item.label}</span>
                      {item.badge && <UnreadBadge count={unread[item.badge]} className="ml-auto" />}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="relative px-5 pb-28">
        <p dir="rtl" lang="ar" className={cn(ayahFont.className, "text-right text-base leading-loose text-muted-foreground/70")}>
          وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا
        </p>
        <TriWave className="pointer-events-none absolute inset-x-0 bottom-0 h-20 opacity-40 md:h-20 dark:opacity-60" />
      </SidebarFooter>
    </Sidebar>
  );
}
