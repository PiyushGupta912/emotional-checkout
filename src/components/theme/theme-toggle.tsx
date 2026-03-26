"use client";

import { motion } from "framer-motion";

import { useTheme } from "@/components/providers/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="flex items-center gap-3 rounded-full border border-[var(--border)] bg-[var(--surface-strong)] px-3 py-2 text-xs uppercase tracking-[0.3em] text-[var(--muted)] shadow-[0_12px_30px_rgba(0,0,0,0.08)] backdrop-blur"
    >
      <span>Theme</span>
      <span className="relative flex h-6 w-12 items-center rounded-full bg-[var(--panel-muted)] p-1">
        <motion.span
          className="h-4 w-4 rounded-full bg-[var(--accent)]"
          animate={{ x: isDark ? 24 : 0 }}
          transition={{ type: "spring", stiffness: 420, damping: 30 }}
        />
      </span>
    </button>
  );
}
