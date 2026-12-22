"use client";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { themeTransition } from "@/lib/motion";

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <button
      type="button"
      aria-label="Cambiar entre modo claro y oscuro"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        themeTransition(() => setTheme(resolvedTheme === "dark" ? "light" : "dark"), r.x + r.width / 2, r.y + r.height / 2);
      }}
      className="grid size-11 place-items-center rounded-full border border-border hover:bg-muted"
    >
      <Sun className="hidden size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
    </button>
  );
}
