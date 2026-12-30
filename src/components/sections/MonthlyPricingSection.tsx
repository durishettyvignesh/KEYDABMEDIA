"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronDown } from "lucide-react";
import {
  COMPARE_ROWS,
  MONTHLY_PLANS,
  buildWhatsAppUrl,
} from "@/data/pricing";

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function MonthlyPricingSection() {
  const [compareOpen, setCompareOpen] = useState(false);

  return (
    <section
      id="pricing"
      data-section="07"
      className="bg-[#F4F2ED] text-[#0A0A0A] border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="micro-label mb-4">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
                aria-hidden="true"
              />
              <span>RETAINERS</span>
            </div>
            <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] tracking-[-0.04em] leading-[0.95]">
              Monthly plans<span className="text-[#FF1E1E]">.</span>
            </h2>
          </div>

          <p className="rounded-full border-[1.5px] border-[#0A0A0A] bg-[#E3E0D8]/60 px-4 py-2 text-xs font-semibold text-[#0A0A0A] self-start">
            Meta ad spend paid separately by client.
          </p>
        </div>

        {/* 3 Plan Cards */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {MONTHLY_PLANS.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: EXPO_OUT,
              }}
              className={`relative flex flex-col justify-between rounded-2xl border-[1.5px] p-6 sm:p-8 hard-shadow hard-shadow-hover ${
                plan.popular
                  ? "border-[#FF1E1E] bg-[#0A0A0A] text-[#F4F2ED] lg:-my-3 lg:py-10"
                  : "border-[#0A0A0A] bg-[#F4F2ED] text-[#0A0A0A]"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-2xl tracking-[-0.03em]">
                    {plan.name}
                    <span className="text-[#FF1E1E]">.</span>
                  </span>
                  {plan.badge && (
                    <span
                      style={{
                        backgroundColor: plan.badgeBg,
                        color: plan.badgeText,
                      }}
                      className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      {plan.badge}
                    </span>
                  )}
                </div>

                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl sm:text-5xl tracking-[-0.04em]">
                    {plan.price}
                  </span>
                  <span
                    className={`text-sm font-medium ${
                      plan.popular ? "text-[#9A9A9A]" : "text-[#6B6B6B]"
                    }`}
                  >
                    {plan.period}
                  </span>
                </div>

                <p
                  className={`mt-3 text-sm ${
                    plan.popular ? "text-[#D4D4D4]" : "text-[#6B6B6B]"
                  }`}
                >
                  {plan.tagline}
                </p>

                <ul className="mt-6 space-y-3 border-t border-current/15 pt-6">
                  {plan.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <Check
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          plan.popular ? "text-[#FF1E1E]" : "text-[#0A0A0A]"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(plan.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0A0A0A] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-300 ${
                  plan.popular
                    ? "bg-[#FF1E1E] text-white hover:bg-[#D9040F]"
                    : "bg-[#0A0A0A] text-[#F4F2ED] hover:bg-[#FF1E1E] hover:text-white"
                }`}
              >
                <span>Choose {plan.name} on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Compare Table (Collapsible on Mobile, Always Open or Toggleable on Desktop) */}
        <div className="mt-14 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] overflow-hidden hard-shadow">
          <button
            type="button"
            onClick={() => setCompareOpen((v) => !v)}
            className="flex w-full items-center justify-between px-6 py-4 text-left md:hidden cursor-pointer"
          >
            <span className="font-display text-xl tracking-[-0.03em]">
              Compare all features<span className="text-[#FF1E1E]">.</span>
            </span>
            <ChevronDown
              className={`h-5 w-5 transition-transform duration-300 ${
                compareOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Desktop always visible; Mobile animated */}
          <div className="hidden md:block">
            <CompareTableContent />
          </div>

          <AnimatePresence initial={false}>
            {compareOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease: EXPO_OUT }}
                className="overflow-hidden md:hidden"
              >
                <CompareTableContent />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function CompareTableContent() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[600px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F2ED]">
            <th className="px-5 py-4 font-bold uppercase tracking-[0.1em] text-xs">
              Deliverable
            </th>
            <th className="px-5 py-4 font-bold uppercase tracking-[0.1em] text-xs text-[#FFD21F]">
              Basic ₹15,000
            </th>
            <th className="px-5 py-4 font-bold uppercase tracking-[0.1em] text-xs text-[#FF7A1A]">
              Premium ₹25,000
            </th>
            <th className="px-5 py-4 font-bold uppercase tracking-[0.1em] text-xs text-[#FF1E1E]">
              Elite ₹50,000
            </th>
          </tr>
        </thead>
        <tbody>
          {COMPARE_ROWS.map((row, idx) => (
            <tr
              key={row.feature}
              className={`border-b border-[#E3E0D8] ${
                idx % 2 === 0 ? "bg-[#F4F2ED]" : "bg-[#E3E0D8]/35"
              }`}
            >
              <td className="px-5 py-3.5 font-medium text-[#0A0A0A]">
                {row.feature}
              </td>
              <td className="px-5 py-3.5 text-[#6B6B6B]">{row.basic}</td>
              <td className="px-5 py-3.5 font-semibold text-[#0A0A0A]">
                {row.premium}
              </td>
              <td className="px-5 py-3.5 font-semibold text-[#0A0A0A]">
                {row.elite}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
