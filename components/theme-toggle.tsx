"use client";

import { useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

const emptySubscribe = () => () => {};

// Avoids the classic setState-in-effect hydration flicker: server snapshot is
// false, client snapshot is true, so the toggle renders inert markup until
// the theme (read from localStorage) is known.
function useIsMounted() {
  return useSyncExternalStore(emptySubscribe, () => true, () => false);
}

// Spreads the new theme outward from the button in a circle that grows to
// cover the whole screen. Falls back to an instant switch when the browser
// has no View Transitions or the visitor prefers reduced motion.
function switchTheme(event: React.MouseEvent<HTMLButtonElement>, next: string, setTheme: (theme: string) => void) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!document.startViewTransition || reduce) {
    setTheme(next);
    return;
  }
  const rect = event.currentTarget.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const transition = document.startViewTransition(() => {
    flushSync(() => setTheme(next));
  });
  transition.ready.then(() => {
    document.documentElement.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  });
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useIsMounted();

  if (!mounted) return <Button variant="ghost" size="icon" disabled className="size-8" />;

  return (
    <Button
      type="button"
      variant="ghost"
      size="icon"
      className="size-8"
      onClick={(event) => switchTheme(event, resolvedTheme === "dark" ? "light" : "dark", setTheme)}
      aria-label="Toggle theme"
    >
      {resolvedTheme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </Button>
  );
}
