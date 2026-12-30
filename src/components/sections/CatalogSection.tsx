"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Play, X } from "lucide-react";
import { InstagramIcon } from "@/components/InstagramIcon";
import {
  EDIT_STYLES,
  INSTAGRAM_PROFILE,
  REELS,
  type ReelCategory,
  type ReelItem,
} from "@/data/reels";
import { buildWhatsAppUrl } from "@/data/pricing";

const FILTERS: (ReelCategory | "All")[] = [
  "All",
  "Social",
  "Engagement",
  "Performance",
  "3D Videos",
];

const EXPO_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CatalogSection({
  activeFilter,
  onFilterChange,
}: {
  activeFilter: ReelCategory | "All";
  onFilterChange: (cat: ReelCategory | "All") => void;
}) {
  const [reels, setReels] = useState<ReelItem[]>(REELS);
  const [selectedReel, setSelectedReel] = useState<ReelItem | null>(null);

  useEffect(() => {
    let active = true;
    try {
      const cached = localStorage.getItem("keydab_reels_cache");
      if (cached) {
        const parsed = JSON.parse(cached) as ReelItem[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setReels(parsed);
        }
      }
    } catch {}

    fetch("/api/reels", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { reels?: ReelItem[] } | null) => {
        if (active && data?.reels && data.reels.length > 0) {
          setReels(data.reels);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const visibleReels =
    activeFilter === "All"
      ? reels
      : reels.filter((r) => r.category === activeFilter);

  return (
    <section
      id="catalog"
      data-section="04"
      className="bg-[#F4F2ED] text-[#0A0A0A] border-b-[1.5px] border-[#0A0A0A]"
    >
      <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 sm:py-24">
        {/* Top Row: Heading + Instagram Profile Link */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="micro-label mb-4">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]"
                aria-hidden="true"
              />
              <span>CATALOG • REELS WE&apos;VE MADE</span>
            </div>
            <h2 className="font-display text-[clamp(2.75rem,6vw,5.5rem)] tracking-[-0.04em] leading-[0.95]">
              Pick your edit<span className="text-[#FF1E1E]">.</span>
            </h2>
          </div>

          <a
            href={INSTAGRAM_PROFILE.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 self-start rounded-full border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-[#F4F2ED] hard-shadow hard-shadow-hover"
          >
            <InstagramIcon className="h-4 w-4 text-[#FF1E1E]" />
            <span>Latest Reels on {INSTAGRAM_PROFILE.handle}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        {/* 3 Edit Styles Explained */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
          {EDIT_STYLES.map((style) => (
            <button
              key={style.name}
              type="button"
              onClick={() => onFilterChange(style.filterKey)}
              className="rounded-xl border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] p-5 text-left transition-colors duration-300 hover:bg-[#E3E0D8]/50 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl tracking-[-0.03em]">
                  {style.name}
                  <span className="text-[#FF1E1E]">.</span>
                </h3>
                <ArrowUpRight className="h-4 w-4 text-[#6B6B6B]" />
              </div>
              <p className="mt-2 text-sm text-[#6B6B6B]">{style.summary}</p>
            </button>
          ))}
        </div>

        {/* Animated Filter Pills */}
        <div className="mt-10 flex flex-wrap items-center gap-2.5">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => onFilterChange(filter)}
                className={`relative rounded-full border-[1.5px] border-[#0A0A0A] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#F4F2ED]"
                    : "bg-[#F4F2ED] text-[#0A0A0A] hover:bg-[#E3E0D8]/60"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalog-filter-pill"
                    transition={{ duration: 0.35, ease: EXPO_OUT }}
                    className="absolute inset-0 -z-0 rounded-full bg-[#0A0A0A]"
                  />
                )}
                <span className="relative z-10">{filter}</span>
              </button>
            );
          })}
        </div>

        {/* Reel Cards Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visibleReels.map((reel, idx) => (
              <motion.article
                key={reel.id}
                layout
                initial={{ opacity: 0, clipPath: "inset(12% 0% 0% 0%)", y: 20 }}
                animate={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)", y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.25),
                  ease: EXPO_OUT,
                }}
                onClick={() => setSelectedReel(reel)}
                data-cursor="expand"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] text-[#F4F2ED] hard-shadow hard-shadow-hover cursor-pointer"
              >
                {/* 9:16 Visual Stage */}
                <div className="relative aspect-[9/12] w-full overflow-hidden bg-[#161616] p-5 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-[1.03]">
                  {reel.thumbnail ? (
                    <img
                      src={reel.thumbnail}
                      alt={reel.title}
                      className="absolute inset-0 h-full w-full object-cover opacity-70"
                    />
                  ) : null}

                  <div className="relative z-10 flex items-center justify-between">
                    <span
                      style={{
                        backgroundColor: reel.accentColor,
                        color:
                          reel.accentColor === "#FFD21F" ? "#0A0A0A" : "#FFFFFF",
                      }}
                      className="rounded-full border border-[#0A0A0A] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em]"
                    >
                      {reel.category}
                    </span>
                    <span className="rounded-full bg-[#0A0A0A]/80 px-2.5 py-1 text-[10px] font-semibold tracking-wider text-[#F4F2ED]">
                      {reel.duration}
                    </span>
                  </div>

                  {/* Center Expanding Red Play Button */}
                  <div className="relative z-10 my-auto flex flex-col items-center justify-center text-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border-[1.5px] border-[#F4F2ED] bg-[#0A0A0A]/70 text-[#F4F2ED] transition-all duration-300 ease-out group-hover:scale-115 group-hover:bg-[#FF1E1E] group-hover:border-[#FF1E1E]">
                      <Play className="ml-0.5 h-5 w-5 fill-current" />
                    </div>
                    <p className="mt-4 max-w-[200px] text-xs font-medium leading-snug text-[#F4F2ED]/80">
                      &ldquo;{reel.hook}&rdquo;
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9A9A9A]">
                    <span>{reel.industry}</span>
                    <span>{INSTAGRAM_PROFILE.handle}</span>
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-center justify-between border-t-[1.5px] border-[#2A2A2A] bg-[#0A0A0A] p-4">
                  <div>
                    <h3 className="font-display text-lg tracking-[-0.02em] text-[#F4F2ED]">
                      {reel.title}
                      <span className="text-[#FF1E1E]">.</span>
                    </h3>
                  </div>
                  <a
                    href={reel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-[#2A2A2A] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[#F4F2ED] transition-colors duration-300 hover:border-[#FF1E1E] hover:bg-[#FF1E1E]"
                  >
                    <span>IG</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Reel Preview & Instagram Modal */}
      <AnimatePresence>
        {selectedReel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedReel(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          >
            <motion.div
              initial={{ scale: 0.94, y: 16, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 16, opacity: 0 }}
              transition={{ duration: 0.35, ease: EXPO_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md overflow-hidden rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] text-[#0A0A0A] hard-shadow"
            >
              <div className="flex items-center justify-between border-b-[1.5px] border-[#0A0A0A] px-5 py-4">
                <div className="micro-label">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]" />
                  <span>{selectedReel.category}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedReel(null)}
                  aria-label="Close reel preview"
                  className="rounded-full border-[1.5px] border-[#0A0A0A] p-1.5 hover:bg-[#0A0A0A] hover:text-[#F4F2ED] transition-colors duration-200 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-5">
                {selectedReel.instagramShortcode ? (
                  <div className="aspect-[9/14] w-full overflow-hidden rounded-xl border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A]">
                    <iframe
                      src={`https://www.instagram.com/reel/${selectedReel.instagramShortcode}/embed`}
                      title={selectedReel.title}
                      className="h-full w-full"
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <div className="flex aspect-[9/10] flex-col justify-between rounded-xl border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] p-6 text-[#F4F2ED]">
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.12em] text-[#9A9A9A]">
                      <span>{selectedReel.industry}</span>
                      <span>{selectedReel.duration}</span>
                    </div>
                    <div className="my-auto text-center">
                      <p className="font-display text-2xl leading-tight">
                        &ldquo;{selectedReel.hook}&rdquo;
                      </p>
                      <p className="mt-3 text-xs text-[#9A9A9A]">
                        Watch this reel style live on {INSTAGRAM_PROFILE.handle}
                      </p>
                    </div>
                    <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em]">
                      <span>{INSTAGRAM_PROFILE.handle}</span>
                      <span className="text-[#FF1E1E]">9:16 REEL</span>
                    </div>
                  </div>
                )}

                <h3 className="font-display mt-5 text-2xl tracking-[-0.03em]">
                  {selectedReel.title}
                  <span className="text-[#FF1E1E]">.</span>
                </h3>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href={selectedReel.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] px-4 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#F4F2ED] hover:bg-[#FF1E1E] transition-colors duration-300"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    <span>Watch on Instagram</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      `Hi KeyDab, I want a ${selectedReel.category} reel like "${selectedReel.title}"`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#0A0A0A] bg-[#FF1E1E] px-4 py-3 text-xs font-bold uppercase tracking-[0.1em] text-white hover:bg-[#D9040F] transition-colors duration-300"
                  >
                    Book Similar
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
