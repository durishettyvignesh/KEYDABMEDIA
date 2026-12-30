"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Play } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";

interface ReelPreviewCard {
  id: string;
  tag: string;
  title: string;
  industry: string;
  bg: string;
  text: string;
  accent: string;
}

const HERO_REELS: ReelPreviewCard[] = [
  {
    id: "reel-1",
    tag: "ENGAGEMENT EDIT",
    title: "Italian Marble Showroom Tour",
    industry: "Interiors • Mumbai",
    bg: "#0A0A0A",
    text: "#F4F2ED",
    accent: "#FF1E1E",
  },
  {
    id: "reel-2",
    tag: "AI 3D VIDEO",
    title: "Laminate Texture Morph Reveal",
    industry: "Plywood & Laminates",
    bg: "#161616",
    text: "#F4F2ED",
    accent: "#FFD21F",
  },
  {
    id: "reel-3",
    tag: "PERFORMANCE AD",
    title: "Modular Kitchen Lead Hook",
    industry: "Furniture & Builders",
    bg: "#FF1E1E",
    text: "#F4F2ED",
    accent: "#0A0A0A",
  },
];

const MARQUEE_ITEMS = [
  "3D VIDEOS",
  "META ADS",
  "REELS",
  "WEBSITES",
  "CONTENT STRATEGY",
  "BRAND SHOOTS",
];

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const stackRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 160, damping: 20, mass: 0.5 };
  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-8, 8]),
    springConfig
  );
  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [8, -8]),
    springConfig
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const interval = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_REELS.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = stackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <section
      id="hero"
      data-section="01"
      className="relative flex min-h-screen flex-col justify-between bg-[#F4F2ED] pt-16 text-[#0A0A0A]"
    >
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-12 px-4 py-12 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.95, ease: EXPO_OUT }}
            className="micro-label mb-6 text-[#0A0A0A]"
          >
            <span
              className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
              aria-hidden="true"
            />
            <span>MUMBAI • DIGITAL MARKETING STUDIO</span>
          </motion.div>

          <h1 className="font-display text-[clamp(3.25rem,8.5vw,7.5rem)] tracking-[-0.04em] leading-[0.93] text-[#0A0A0A]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.78, delay: 1.05, ease: EXPO_OUT }}
              >
                Make your
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                className="block"
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.78, delay: 1.15, ease: EXPO_OUT }}
              >
                brand{" "}
                <span className="relative inline-block text-[#FF1E1E]">
                  move
                  <motion.span
                    initial={{ y: -48, scale: 0.5, opacity: 0 }}
                    animate={{
                      y: [-48, 0, -14, 0],
                      scale: [0.5, 1.1, 0.95, 1],
                      opacity: 1,
                    }}
                    transition={{
                      duration: 0.65,
                      delay: 1.4,
                      times: [0, 0.5, 0.75, 1],
                      ease: "easeOut",
                    }}
                    className="ml-1 inline-block h-[0.18em] w-[0.18em] rounded-full bg-[#FF1E1E] align-baseline"
                  />
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.32, ease: EXPO_OUT }}
            className="mt-6 max-w-xl text-base sm:text-lg font-medium leading-relaxed text-[#6B6B6B]"
          >
            We plan, shoot, edit and post. Content, Meta Ads and 3D videos for
            interiors and building brands.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 1.45, ease: EXPO_OUT }}
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <MagneticButton href="#catalog" variant="red">
              <span>See Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </MagneticButton>
            <MagneticButton href="#pricing" variant="outline">
              <span>See Pricing</span>
            </MagneticButton>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="mt-6 text-xs font-semibold uppercase tracking-[0.12em] text-[#6B6B6B]"
          >
            No random posting. Every video has a job — get seen, get saved, get
            enquiries.
          </motion.p>
        </div>

        {/* Right Column: Floating Tilt Reel Card Stack */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end">
          <motion.div
            ref={stackRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={() =>
              setActiveIndex((prev) => (prev + 1) % HERO_REELS.length)
            }
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25, ease: EXPO_OUT }}
            style={{
              perspective: 1000,
              rotateX,
              rotateY,
            }}
            data-cursor="expand"
            className="relative h-[380px] w-[250px] sm:h-[430px] sm:w-[280px] cursor-pointer select-none"
            title="Click to cycle reels"
          >
            {HERO_REELS.map((reel, idx) => {
              const offset =
                (idx - activeIndex + HERO_REELS.length) % HERO_REELS.length;
              const isFront = offset === 0;
              const translateX = offset * 14;
              const translateY = offset * 10;
              const rotate = offset === 0 ? -1.5 : offset === 1 ? 3 : 6.5;
              const scale = 1 - offset * 0.05;
              const zIndex = HERO_REELS.length - offset;

              return (
                <motion.div
                  key={reel.id}
                  animate={{
                    x: translateX,
                    y: translateY,
                    rotate,
                    scale,
                    zIndex,
                  }}
                  transition={{
                    duration: 0.65,
                    ease: EXPO_OUT,
                  }}
                  style={{
                    backgroundColor: reel.bg,
                    color: reel.text,
                  }}
                  className="absolute inset-0 flex flex-col justify-between rounded-2xl border-[1.5px] border-[#0A0A0A] p-5 hard-shadow"
                >
                  <div className="flex items-center justify-between">
                    <span
                      style={{
                        backgroundColor: reel.accent,
                        color: reel.accent === "#FFD21F" ? "#0A0A0A" : "#FFFFFF",
                      }}
                      className="rounded-full border border-[#0A0A0A] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      {reel.tag}
                    </span>
                    <span className="text-[11px] font-semibold opacity-75">
                      @keydabmedia
                    </span>
                  </div>

                  <div className="my-auto flex flex-col items-center justify-center py-6">
                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-full border-[1.5px] border-current transition-transform duration-300 ease-out ${
                        isFront ? "scale-100" : "scale-90 opacity-60"
                      }`}
                    >
                      <Play className="ml-0.5 h-6 w-6 fill-current" />
                    </div>
                    <span className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] opacity-75">
                      9:16 REEL
                    </span>
                  </div>

                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] opacity-75">
                      {reel.industry}
                    </p>
                    <h2 className="font-display mt-1 text-2xl leading-[0.98] tracking-[-0.03em]">
                      {reel.title}
                      <span className="text-[#FF1E1E]">.</span>
                    </h2>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* Bottom Marquee Strip */}
      <div className="w-full overflow-hidden border-t-[1.5px] border-b-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] py-3.5 text-[#F4F2ED]">
        <div className="animate-marquee flex items-center whitespace-nowrap">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-6 px-4 text-xs sm:text-sm font-bold uppercase tracking-[0.16em]"
              >
                <span>{item}</span>
                <span
                  className="h-2 w-2 rounded-full bg-[#FF1E1E]"
                  aria-hidden="true"
                />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
