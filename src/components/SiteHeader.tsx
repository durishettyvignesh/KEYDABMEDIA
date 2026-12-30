"use client";

import { motion, AnimatePresence } from "framer-motion";

interface SiteHeaderProps {
  activeSection?: string;
  totalSections?: string;
}

export function SiteHeader({
  activeSection = "01",
  totalSections = "09",
}: SiteHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b-[1.5px] border-[#0A0A0A] bg-[#F4F2ED]/95 backdrop-blur-none">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8">
        <a
          href="#hero"
          className="font-display text-2xl sm:text-[28px] tracking-[-0.04em] text-[#0A0A0A] inline-flex items-baseline"
        >
          KEYDAB
          <span
            className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#FF1E1E]"
            aria-hidden="true"
          />
        </a>

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.12em]"
        >
          <a
            href="#catalog"
            className="hover:text-[#FF1E1E] transition-colors duration-300"
          >
            Work
          </a>
          <a
            href="#services"
            className="hover:text-[#FF1E1E] transition-colors duration-300"
          >
            Services
          </a>
          <a
            href="#pricing"
            className="hover:text-[#FF1E1E] transition-colors duration-300"
          >
            Pricing
          </a>
          <a
            href="#faq"
            className="hover:text-[#FF1E1E] transition-colors duration-300"
          >
            FAQ
          </a>
        </nav>

        <div className="flex items-center gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] px-3.5 py-1 text-xs font-bold tracking-[0.08em]">
            <span
              className="h-2 w-2 rounded-full bg-[#FF1E1E]"
              aria-hidden="true"
            />
            <AnimatePresence mode="wait">
              <motion.span
                key={activeSection}
                initial={{ y: 6, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -6, opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                {activeSection}
              </motion.span>
            </AnimatePresence>
            <span className="text-[#6B6B6B]">/ {totalSections}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
