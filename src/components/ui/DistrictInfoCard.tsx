"use client";

import Link from "next/link";
import { motion } from "motion/react";
import type { DistrictCardInfo, UiLabels } from "@/data/portfolio";

interface DistrictInfoCardProps {
  card: DistrictCardInfo;
  ui: UiLabels;
  prefersReducedMotion: boolean;
  onClose: () => void;
}

export function DistrictInfoCard({
  card,
  ui,
  prefersReducedMotion,
  onClose,
}: DistrictInfoCardProps) {
  return (
    <motion.aside
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      transition={{ duration: prefersReducedMotion ? 0 : 0.18 }}
      aria-label={card.title}
      className="pointer-events-auto fixed inset-x-3 bottom-3 z-40 rounded-2xl border-2 border-[#1F2A37] bg-white p-4 shadow-lg dark:border-[#E8EDF2]/30 dark:bg-[#1F2A37] sm:inset-x-auto sm:bottom-auto sm:right-6 sm:top-20 sm:w-80 sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <h2 className="font-display text-lg font-bold leading-snug text-[#1F2A37] dark:text-[#E8EDF2]">
          {card.title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          aria-label={ui.closeCard}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-[#1F2A37]/70 transition-colors hover:bg-[#E8EDE4] hover:text-[#1F2A37] dark:text-[#E8EDF2]/70 dark:hover:bg-[#3A4756] dark:hover:text-[#E8EDF2]"
        >
          ✕
        </button>
      </div>

      <p className="mt-2 text-base leading-relaxed text-[#1F2A37]/85 dark:text-[#E8EDF2]/85">
        {card.summary}
      </p>

      {card.tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {card.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md bg-[#E8EDE4] px-2.5 py-1 text-xs font-semibold text-[#1F2A37] dark:bg-[#3A4756] dark:text-[#E8EDF2]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex items-center gap-2">
        <Link
          href={card.href}
          className="inline-flex min-h-11 flex-1 items-center justify-center rounded-xl bg-[#C2255C] px-4 py-2.5 font-display text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-[#E0447C]"
        >
          {ui.enterDistrict} →
        </Link>
      </div>
    </motion.aside>
  );
}
