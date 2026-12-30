"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MessageCircle, Plus } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import { FAQS, buildWhatsAppUrl } from "@/data/pricing";
import { INSTAGRAM_PROFILE } from "@/data/reels";
import { MagneticButton } from "@/components/MagneticButton";

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function FaqFooterSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" data-section="09">
      {/* FAQ Accordion on Off-White */}
      <div className="bg-[#F4F2ED] text-[#0A0A0A] border-b-[1.5px] border-[#0A0A0A]">
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24">
          <div className="micro-label mb-4">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
              aria-hidden="true"
            />
            <span>FAQ</span>
          </div>

          <h2 className="font-display text-[clamp(2.5rem,5.5vw,4.75rem)] tracking-[-0.04em] leading-[0.95]">
            Quick answers<span className="text-[#FF1E1E]">.</span>
          </h2>

          <div className="mt-10 divide-y-[1.5px] divide-[#0A0A0A] border-t-[1.5px] border-b-[1.5px] border-[#0A0A0A]">
            {FAQS.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question}>
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
                  >
                    <span className="font-display text-xl sm:text-2xl tracking-[-0.02em]">
                      {item.question}
                    </span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#0A0A0A] transition-transform duration-300 ${
                        isOpen ? "rotate-45 bg-[#FF1E1E] text-white" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: EXPO_OUT }}
                        className="overflow-hidden"
                      >
                        <p className="pb-6 max-w-2xl text-sm sm:text-base leading-relaxed text-[#6B6B6B]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Black Finale + Giant KEYDAB. */}
      <footer className="bg-[#0A0A0A] text-[#F4F2ED] pt-16 sm:pt-24 pb-24 md:pb-12 overflow-hidden">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
          <motion.div
            initial={{ y: -32, opacity: 0 }}
            whileInView={{ y: [ -32, 0, -10, 0 ], opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="mb-6 h-4 w-4 rounded-full bg-[#FF1E1E]"
            aria-hidden="true"
          />

          <h2 className="font-display text-[clamp(3rem,8.5vw,7.5rem)] tracking-[-0.04em] leading-[0.93] max-w-4xl">
            Let&apos;s plan your first shoot
            <span className="text-[#FF1E1E]">.</span>
          </h2>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <MagneticButton
              href={buildWhatsAppUrl("Hi KeyDab, let's plan our first shoot")}
              target="_blank"
              rel="noopener noreferrer"
              variant="red"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp +91 93260 80536</span>
            </MagneticButton>

            <MagneticButton
              href={INSTAGRAM_PROFILE.url}
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              <InstagramIcon className="h-4 w-4" />
              <span>{INSTAGRAM_PROFILE.handle}</span>
              <ArrowUpRight className="h-4 w-4" />
            </MagneticButton>
          </div>

          <div className="mt-16 flex flex-col gap-4 border-t border-[#2A2A2A] pt-8 text-xs font-semibold uppercase tracking-[0.12em] text-[#9A9A9A] sm:flex-row sm:items-center sm:justify-between">
            <span>KEYDAB DIGITAL MARKETING STUDIO • MUMBAI</span>
            <div className="flex items-center gap-6">
              <span>keydabbusiness@gmail.com</span>
              <a
                href="/admin"
                className="text-[#F4F2ED] underline underline-offset-4 hover:text-[#FF1E1E] transition-colors duration-200"
              >
                Admin
              </a>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="font-display mt-10 select-none text-center text-[clamp(4.5rem,21vw,19rem)] leading-[0.82] tracking-[-0.05em] text-[#F4F2ED]"
          >
            KEYDAB<span className="text-[#FF1E1E]">.</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
