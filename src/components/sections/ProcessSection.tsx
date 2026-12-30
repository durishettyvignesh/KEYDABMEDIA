"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCheck, Heart, MapPin } from "lucide-react";

const CHAT_BUBBLES = [
  {
    text: "We plan.",
    sub: "Hooks, shot list & monthly calendar",
    align: "left" as const,
    bg: "#FF1E1E",
    textCol: "#FFFFFF",
    icon: "ticks" as const,
  },
  {
    text: "We shoot.",
    sub: "On-ground camera & lighting at your showroom",
    align: "right" as const,
    bg: "#0A0A0A",
    textCol: "#F4F2ED",
    icon: "heart" as const,
  },
  {
    text: "We edit.",
    sub: "Motion captions, sound design & colour grade",
    align: "left" as const,
    bg: "#FF1E1E",
    textCol: "#FFFFFF",
    icon: "ticks" as const,
  },
  {
    text: "You post.",
    sub: "Actually, we schedule & run Meta Ads too.",
    align: "right" as const,
    bg: "#0A0A0A",
    textCol: "#F4F2ED",
    icon: "heart" as const,
  },
];

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="process"
      data-section="05"
      ref={ref}
      className="bg-[#F4F2ED] text-[#0A0A0A] border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-12 px-4 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center">
        {/* Left: Chat Bubbles */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div className="micro-label mb-2">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
              aria-hidden="true"
            />
            <span>HOW IT WORKS</span>
          </div>

          <div className="flex flex-col gap-4 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] p-5 sm:p-8 hard-shadow">
            {CHAT_BUBBLES.map((bubble, idx) => (
              <motion.div
                key={bubble.text}
                initial={{ opacity: 0, y: 22, scale: 0.94 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.14,
                  ease: EXPO_OUT,
                }}
                className={`flex ${
                  bubble.align === "right" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  style={{
                    backgroundColor: bubble.bg,
                    color: bubble.textCol,
                  }}
                  className="max-w-[88%] sm:max-w-[75%] rounded-2xl border-[1.5px] border-[#0A0A0A] px-5 py-4 hard-shadow"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-display text-2xl sm:text-3xl tracking-[-0.03em]">
                      {bubble.text}
                    </span>
                    {bubble.icon === "ticks" ? (
                      <CheckCheck className="h-5 w-5 shrink-0 opacity-90" />
                    ) : (
                      <Heart className="h-5 w-5 shrink-0 fill-[#FF1E1E] text-[#FF1E1E]" />
                    )}
                  </div>
                  <p className="mt-1 text-xs sm:text-sm opacity-85">
                    {bubble.sub}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right: "We come to you." + Animated Route Lines */}
        <div className="lg:col-span-5 flex flex-col items-start lg:pl-6">
          <div className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[#F4F2ED]">
            <MapPin className="h-3.5 w-3.5 text-[#FF1E1E]" />
            <span>Mumbai &amp; Beyond</span>
          </div>

          <h2 className="font-display mt-6 text-[clamp(2.75rem,5.5vw,4.75rem)] tracking-[-0.04em] leading-[0.95]">
            We come to you<span className="text-[#FF1E1E]">.</span>
          </h2>

          <p className="mt-4 text-base text-[#6B6B6B] max-w-md">
            No shipping products to a studio. Our crew arrives at your
            showroom, factory, or project site with lighting, gimbal &amp; audio
            ready.
          </p>

          {/* Animated SVG Route Lines Drawing to Center Dot */}
          <div className="mt-8 w-full max-w-sm rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#161616] p-6 hard-shadow">
            <svg
              viewBox="0 0 320 140"
              className="w-full h-auto"
              aria-label="Route lines converging to your site"
            >
              <motion.path
                d="M 16 24 C 85 24, 100 70, 160 70"
                fill="none"
                stroke="#FF1E1E"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.2, ease: EXPO_OUT }}
              />
              <motion.path
                d="M 16 116 C 85 116, 100 70, 160 70"
                fill="none"
                stroke="#F4F2ED"
                strokeWidth="2"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.35, ease: EXPO_OUT }}
              />
              <motion.path
                d="M 304 28 C 235 28, 220 70, 160 70"
                fill="none"
                stroke="#FF1E1E"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.45, ease: EXPO_OUT }}
              />
              <motion.path
                d="M 304 112 C 235 112, 220 70, 160 70"
                fill="none"
                stroke="#F4F2ED"
                strokeWidth="2"
                strokeDasharray="5 5"
                initial={{ pathLength: 0 }}
                animate={inView ? { pathLength: 1 } : {}}
                transition={{ duration: 0.9, delay: 0.55, ease: EXPO_OUT }}
              />

              {/* Endpoint nodes */}
              <circle cx="16" cy="24" r="4" fill="#F4F2ED" />
              <circle cx="16" cy="116" r="4" fill="#F4F2ED" />
              <circle cx="304" cy="28" r="4" fill="#F4F2ED" />
              <circle cx="304" cy="112" r="4" fill="#F4F2ED" />

              {/* Center Target Red Dot */}
              <motion.circle
                cx="160"
                cy="70"
                r="10"
                fill="#FF1E1E"
                initial={{ scale: 0 }}
                animate={inView ? { scale: [0, 1.3, 1] } : {}}
                transition={{ duration: 0.6, delay: 0.85, ease: "easeOut" }}
              />
              <circle
                cx="160"
                cy="70"
                r="18"
                fill="none"
                stroke="#FF1E1E"
                strokeWidth="1.5"
                opacity="0.45"
              />
            </svg>
            <p className="mt-2 text-center text-[11px] font-bold uppercase tracking-[0.14em] text-[#F4F2ED]/80">
              Showroom • Factory • Site Shoot
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
