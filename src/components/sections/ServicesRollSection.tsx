"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import type { ReelCategory } from "@/data/reels";

gsap.registerPlugin(ScrollTrigger);

interface ServiceItem {
  label: string;
  filterCategory: ReelCategory | "All";
}

const SERVICES: ServiceItem[] = [
  { label: "Content Strategy", filterCategory: "All" },
  { label: "Video Shoots", filterCategory: "Social" },
  { label: "Social Edits", filterCategory: "Social" },
  { label: "Engagement Edits", filterCategory: "Engagement" },
  { label: "Performance Ads", filterCategory: "Performance" },
  { label: "Meta Campaigns", filterCategory: "Performance" },
  { label: "3D Videos", filterCategory: "3D Videos" },
  { label: "Websites", filterCategory: "All" },
];

export function ServicesRollSection({
  onSelectService,
}: {
  onSelectService: (category: ReelCategory | "All") => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top top",
        end: () => `+=${SERVICES.length * 220}`,
        pin: true,
        scrub: 0.4,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            SERVICES.length - 1,
            Math.floor(self.progress * SERVICES.length)
          );
          setActiveIdx(nextIdx);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleServiceClick = (filterCategory: ReelCategory | "All") => {
    onSelectService(filterCategory);
    const catalogEl = document.getElementById("catalog");
    if (catalogEl) {
      catalogEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="services"
      data-section="03"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between bg-[#F4F2ED] text-[#0A0A0A] border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-center px-4 py-20 sm:px-8">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="micro-label">
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
              aria-hidden="true"
            />
            <span>SERVICES • HUM POORI MACHINE CHALATE HAIN</span>
          </div>
          <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]">
            Scroll or tap any service to filter work ↓
          </span>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          {SERVICES.map((service, idx) => {
            const isActive = idx === activeIdx;
            const isPast = idx < activeIdx;

            return (
              <button
                key={service.label}
                type="button"
                onClick={() => handleServiceClick(service.filterCategory)}
                className="group relative flex items-center justify-between border-b border-[#E3E0D8] py-2 sm:py-2.5 text-left transition-transform duration-300 ease-out cursor-pointer"
                style={{
                  transform: isActive
                    ? "scale(1) translateX(8px)"
                    : isPast
                    ? "scale(0.95) translateX(0px)"
                    : "scale(0.97) translateX(0px)",
                  opacity: isActive ? 1 : isPast ? 0.32 : 0.55,
                }}
              >
                <span className="relative inline-flex items-baseline gap-3">
                  {isActive && (
                    <span
                      className="inline-block h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-[#FF1E1E] animate-bounce"
                      aria-hidden="true"
                    />
                  )}
                  <span
                    className={`font-display text-[clamp(1.75rem,4.6vw,4.25rem)] tracking-[-0.04em] leading-[0.95] transition-colors duration-300 ${
                      isActive
                        ? "text-[#0A0A0A]"
                        : "text-[#6B6B6B] group-hover:text-[#0A0A0A]"
                    }`}
                  >
                    {service.label}
                    <span className="text-[#FF1E1E]">.</span>
                  </span>
                </span>

                <span
                  className={`inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#0A0A0A] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] transition-all duration-300 ${
                    isActive
                      ? "bg-[#FF1E1E] text-white opacity-100"
                      : "bg-[#F4F2ED] text-[#0A0A0A] opacity-0 group-hover:opacity-100"
                  }`}
                >
                  <span>View</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
