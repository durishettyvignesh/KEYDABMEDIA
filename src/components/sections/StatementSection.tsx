"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = ["One", "idea.", "We", "make", "it", "seen."];

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const el = sectionRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const words = el.querySelectorAll(".statement-word");
      gsap.fromTo(
        words,
        { opacity: 0.18, y: 24 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: "bottom 60%",
            scrub: 0.5,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="statement"
      data-section="06"
      ref={sectionRef}
      className="bg-[#FF1E1E] text-white border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto flex min-h-[75vh] max-w-[1440px] flex-col justify-center px-4 py-20 sm:px-8 sm:py-28">
        <div className="micro-label mb-8 text-white/90">
          <span
            className="h-2.5 w-2.5 rounded-full bg-[#0A0A0A]"
            aria-hidden="true"
          />
          <span>THE PROMISE</span>
        </div>

        <h2 className="font-display text-[clamp(3.25rem,9vw,8.5rem)] tracking-[-0.04em] leading-[0.94] max-w-5xl">
          {WORDS.map((word, idx) => (
            <span
              key={`${word}-${idx}`}
              className="statement-word mr-[0.22em] inline-block"
            >
              {word}
            </span>
          ))}
        </h2>

        <p className="mt-8 max-w-xl text-base sm:text-lg font-medium text-white/90">
          No random posting. Every reel, 3D video, and ad has one job — get
          seen, get saved, get enquiries.
        </p>
      </div>
    </section>
  );
}
