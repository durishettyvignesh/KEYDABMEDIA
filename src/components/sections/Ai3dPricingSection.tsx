"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Box } from "lucide-react";
import {
  AI_3D_ADDONS,
  AI_3D_PACKAGES,
  buildWhatsAppUrl,
} from "@/data/pricing";

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function Ai3dPricingSection() {
  return (
    <section
      id="ai-3d"
      data-section="08"
      className="bg-[#0A0A0A] text-[#F4F2ED] border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="micro-label mb-4 text-[#F4F2ED]/80">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
                aria-hidden="true"
              />
              <span>3D STUDIO • PER-VIDEO PRICING</span>
            </div>
            <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] tracking-[-0.04em] leading-[0.95]">
              AI 3D videos<span className="text-[#FF1E1E]">.</span>
            </h2>
          </div>

          <p className="text-sm text-[#9A9A9A] max-w-sm">
            Photoreal product spins, architectural walkthroughs &amp; brand
            films built for interiors, laminates, and builders.
          </p>
        </div>

        {/* 3D Package Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {AI_3D_PACKAGES.map((pkg, idx) => (
            <motion.div
              key={pkg.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: EXPO_OUT,
              }}
              className="flex flex-col justify-between rounded-2xl border-[1.5px] border-[#2A2A2A] bg-[#161616] p-6 sm:p-8 transition-colors duration-300 hover:border-[#FF1E1E]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Box className="h-5 w-5 text-[#FF1E1E]" />
                  <span className="rounded-full border border-[#2A2A2A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#9A9A9A]">
                    {pkg.duration}
                  </span>
                </div>

                <h3 className="font-display mt-5 text-2xl sm:text-3xl tracking-[-0.03em]">
                  {pkg.name}
                  <span className="text-[#FF1E1E]">.</span>
                </h3>

                <div className="mt-3 font-display text-4xl sm:text-5xl tracking-[-0.04em] text-[#F4F2ED]">
                  {pkg.price}
                </div>

                <dl className="mt-6 space-y-2.5 border-t border-[#2A2A2A] pt-5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-[#9A9A9A]">Scope</dt>
                    <dd className="font-semibold text-[#F4F2ED]">{pkg.scope}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#9A9A9A]">Revisions</dt>
                    <dd className="font-semibold text-[#F4F2ED]">
                      {pkg.revisions}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-[#9A9A9A]">Delivery</dt>
                    <dd className="font-semibold text-[#F4F2ED]">
                      {pkg.delivery}
                    </dd>
                  </div>
                </dl>
              </div>

              <a
                href={buildWhatsAppUrl(pkg.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#F4F2ED] bg-transparent px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#F4F2ED] transition-colors duration-300 hover:border-[#FF1E1E] hover:bg-[#FF1E1E] hover:text-white"
              >
                <span>Book {pkg.name}</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Add-ons & Terms */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8 rounded-2xl border-[1.5px] border-[#2A2A2A] bg-[#161616] p-6">
            <div className="micro-label mb-4 text-[#F4F2ED]/80">
              <span className="h-2 w-2 rounded-full bg-[#FF1E1E]" />
              <span>ADD-ONS</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {AI_3D_ADDONS.map((addon) => (
                <div
                  key={addon.label}
                  className="flex items-center justify-between rounded-xl border border-[#2A2A2A] bg-[#0A0A0A] px-4 py-3 text-sm"
                >
                  <span className="text-[#D4D4D4]">{addon.label}</span>
                  <span className="font-bold text-[#FF1E1E]">{addon.price}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col justify-center rounded-2xl border-[1.5px] border-[#2A2A2A] bg-[#161616] p-6">
            <div className="micro-label mb-3 text-[#F4F2ED]/80">
              <span className="h-2 w-2 rounded-full bg-[#FF1E1E]" />
              <span>PAYMENT &amp; TERMS</span>
            </div>
            <p className="text-sm leading-relaxed text-[#9A9A9A]">
              50% advance, 50% before final delivery without watermark, source
              files not included.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
