"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface StatItem {
  value: number;
  suffix: string;
  label: string;
}

const STATS: StatItem[] = [
  { value: 40, suffix: "+", label: "Brands" },
  { value: 200, suffix: "+", label: "Videos / month" },
  { value: 15, suffix: "+", label: "Industries" },
];

const INDUSTRIES = [
  "INTERIORS",
  "FURNITURE",
  "PLYWOOD",
  "LAMINATES",
  "BUILDERS",
  "SHOWROOMS",
];

function AnimatedCounter({
  value,
  suffix,
  active,
}: {
  value: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setCount(value);
      return;
    }

    const duration = 850;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // power3.out easing
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * value));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, value]);

  return (
    <span>
      {count}
      <span className="text-[#FF1E1E]">{suffix}</span>
    </span>
  );
}

export function ProofSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="proof"
      data-section="02"
      ref={ref}
      className="bg-[#0A0A0A] text-[#F4F2ED] border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20">
        <div className="micro-label mb-8 text-[#F4F2ED]/80">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
            aria-hidden="true"
          />
          <span>PROOF • MUMBAI</span>
        </div>

        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-10">
          {STATS.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.65,
                delay: idx * 0.09,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="border-l-[1.5px] border-[#2A2A2A] pl-5"
            >
              <div className="font-display text-[clamp(2.5rem,5vw,4.5rem)] tracking-[-0.04em] leading-none">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  active={inView}
                />
              </div>
              <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#9A9A9A]">
                {stat.label}
              </p>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.65,
              delay: 0.27,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="border-l-[1.5px] border-[#2A2A2A] pl-5"
          >
            <div className="font-display text-[clamp(2rem,4vw,3.5rem)] tracking-[-0.04em] leading-none">
              Mumbai<span className="text-[#FF1E1E]">.</span>
            </div>
            <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.12em] text-[#9A9A9A]">
              On-ground shoots
            </p>
          </motion.div>
        </div>
      </div>

      {/* Industries Rolling Strip */}
      <div className="w-full overflow-hidden border-t-[1.5px] border-[#2A2A2A] bg-[#161616] py-3.5">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...INDUSTRIES, ...INDUSTRIES, ...INDUSTRIES].map((ind, idx) => (
            <span
              key={`${ind}-${idx}`}
              className="inline-flex items-center gap-6 px-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em] text-[#F4F2ED]"
            >
              <span>{ind}</span>
              <span
                className="h-2 w-2 rounded-full bg-[#FF1E1E]"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
