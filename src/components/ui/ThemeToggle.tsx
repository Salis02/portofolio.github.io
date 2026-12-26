"use client";

import { useEffect, useState } from "react";

interface ThemeToggleProps {
  label?: string;
  className?: string;
}

export function ThemeToggle({ label, className = "" }: ThemeToggleProps) {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const handleSystemChange = (e: MediaQueryListEvent) => {
      try {
        if (!localStorage.getItem("career_city_theme")) {
          document.documentElement.classList.toggle("dark", e.matches);
          setIsDark(e.matches);
        }
      } catch {
        // Ignore storage errors
      }
    };
    mq.addEventListener("change", handleSystemChange);
    return () => mq.removeEventListener("change", handleSystemChange);
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle("dark", nextDark);
    setIsDark(nextDark);
    try {
      localStorage.setItem("career_city_theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label ?? (isDark ? "Switch to light mode" : "Switch to dark mode")}
      title={label ?? (isDark ? "Light mode" : "Dark mode")}
      className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border border-[#1F2A37]/20 bg-white px-2.5 text-base font-bold text-[#1F2A37] transition-colors hover:bg-[#E8EDE4] dark:border-[#E8EDF2]/20 dark:bg-[#1F2A37] dark:text-[#E8EDF2] dark:hover:bg-[#3A4756] ${className}`}
    >
      {isDark ? "☀" : "☾"}
    </button>
  );
}
