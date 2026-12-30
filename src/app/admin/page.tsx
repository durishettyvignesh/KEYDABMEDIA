"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CheckCircle2, Plus, Trash2 } from "lucide-react";
import type { ReelCategory, ReelItem } from "@/data/reels";
import { extractInstagramShortcode } from "@/lib/instagram";
import { InstagramIcon } from "@/components/InstagramIcon";

const CATEGORIES: ReelCategory[] = [
  "Social",
  "Engagement",
  "Performance",
  "3D Videos",
];

const INDUSTRIES = [
  "Interiors",
  "Furniture",
  "Plywood & Laminates",
  "Builders",
  "Showrooms",
];

export default function AdminReelsPage() {
  const [reels, setReels] = useState<ReelItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [instagramUrl, setInstagramUrl] = useState("");
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ReelCategory>("Engagement");
  const [industry, setIndustry] = useState("Interiors");
  const [hook, setHook] = useState("");
  const [duration, setDuration] = useState("0:30");
  const [thumbnail, setThumbnail] = useState("");

  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const detectedShortcode = extractInstagramShortcode(instagramUrl);

  const loadReels = async () => {
    try {
      const res = await fetch("/api/reels", { cache: "no-store" });
      const data = (await res.json()) as { reels?: ReelItem[] };
      if (data.reels) {
        setReels(data.reels);
        try {
          localStorage.setItem("keydab_reels_cache", JSON.stringify(data.reels));
        } catch {}
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadReels();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/reels", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          instagramUrl,
          title,
          category,
          industry,
          hook,
          duration,
          thumbnail,
        }),
      });

      const data = (await res.json()) as {
        error?: string;
        reels?: ReelItem[];
      };

      if (!res.ok) {
        setStatusMsg({
          type: "error",
          text: data.error || "Could not add reel.",
        });
        return;
      }

      if (data.reels) setReels(data.reels);
      setInstagramUrl("");
      setTitle("");
      setHook("");
      setThumbnail("");
      setStatusMsg({
        type: "success",
        text: "Reel added to live website catalog.",
      });
    } catch {
      setStatusMsg({
        type: "error",
        text: "Network error while saving reel.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    setStatusMsg(null);
    const res = await fetch(`/api/reels?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      const data = (await res.json()) as { reels?: ReelItem[] };
      if (data.reels) setReels(data.reels);
      setStatusMsg({ type: "success", text: "Reel removed from catalog." });
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F2ED] text-[#0A0A0A]">
      {/* Top Bar */}
      <header className="border-b-[1.5px] border-[#0A0A0A] bg-[#F4F2ED]">
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between px-4 sm:px-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="font-display text-2xl tracking-[-0.04em] inline-flex items-baseline"
            >
              KEYDAB
              <span className="ml-0.5 inline-block h-2 w-2 rounded-full bg-[#FF1E1E]" />
            </Link>
            <span className="rounded-full border-[1.5px] border-[#0A0A0A] bg-[#0A0A0A] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#F4F2ED]">
              REEL ADMIN
            </span>
          </div>

          <Link
            href="/#catalog"
            className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] px-4 py-2 text-xs font-bold uppercase tracking-[0.1em] hover:bg-[#0A0A0A] hover:text-[#F4F2ED] transition-colors duration-300"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>View Live Website</span>
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1280px] grid-cols-1 gap-10 px-4 py-10 sm:px-8 lg:grid-cols-12">
        {/* Left: Paste Instagram Link Form */}
        <section className="lg:col-span-5">
          <div className="rounded-2xl border-[1.5px] border-[#0A0A0A] bg-[#F4F2ED] p-6 sm:p-8 hard-shadow">
            <div className="micro-label mb-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]" />
              <span>FEED REEL</span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl tracking-[-0.04em] leading-[0.95]">
              Paste Instagram link<span className="text-[#FF1E1E]">.</span>
            </h1>
            <p className="mt-2 text-sm text-[#6B6B6B]">
              Drop any <code className="font-semibold text-[#0A0A0A]">instagram.com/reel/...</code> link below. It immediately publishes to the live Catalog section.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                  Instagram Reel URL *
                </label>
                <input
                  type="url"
                  required
                  value={instagramUrl}
                  onChange={(e) => setInstagramUrl(e.target.value)}
                  placeholder="https://www.instagram.com/reel/C8xYz123/"
                  className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-4 py-3 text-sm outline-none focus:border-[#FF1E1E]"
                />
                {detectedShortcode && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0A]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#FF1E1E]" />
                    <span>
                      Embed ready — detected Reel ID:{" "}
                      <code className="bg-[#E3E0D8] px-1.5 py-0.5 rounded">
                        {detectedShortcode}
                      </code>
                    </span>
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                  Reel Title
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Italian Marble Showroom Tour"
                  className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#FF1E1E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                    Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ReelCategory)}
                    className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF1E1E]"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                    Industry
                  </label>
                  <select
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF1E1E]"
                  >
                    {INDUSTRIES.map((ind) => (
                      <option key={ind} value={ind}>
                        {ind}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                  Hook / One-liner
                </label>
                <input
                  type="text"
                  value={hook}
                  onChange={(e) => setHook(e.target.value)}
                  placeholder="e.g. One sheet. Five luxury finishes."
                  className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-4 py-2.5 text-sm outline-none focus:border-[#FF1E1E]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                    placeholder="0:30"
                    className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF1E1E]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-[0.1em] mb-1.5">
                    Thumbnail URL (optional)
                  </label>
                  <input
                    type="url"
                    value={thumbnail}
                    onChange={(e) => setThumbnail(e.target.value)}
                    placeholder="https://..."
                    className="w-full rounded-xl border-[1.5px] border-[#0A0A0A] bg-white px-3 py-2.5 text-sm outline-none focus:border-[#FF1E1E]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0A0A0A] bg-[#FF1E1E] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.12em] text-white hard-shadow hover:bg-[#D9040F] transition-colors duration-300 disabled:opacity-60 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>{submitting ? "Publishing..." : "Add Reel to Website"}</span>
              </button>

              {statusMsg && (
                <p
                  className={`rounded-xl border-[1.5px] border-[#0A0A0A] px-4 py-2.5 text-xs font-semibold ${
                    statusMsg.type === "success"
                      ? "bg-[#FFD21F] text-[#0A0A0A]"
                      : "bg-[#FF1E1E] text-white"
                  }`}
                >
                  {statusMsg.text}
                </p>
              )}
            </form>
          </div>
        </section>

        {/* Right: Live Reels List */}
        <section className="lg:col-span-7">
          <div className="flex items-center justify-between mb-4">
            <div className="micro-label">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF1E1E]" />
              <span>LIVE ON WEBSITE ({reels.length})</span>
            </div>
          </div>

          {loading ? (
            <p className="text-sm text-[#6B6B6B]">Loading reels...</p>
          ) : (
            <div className="space-y-3">
              <AnimatePresence initial={false}>
                {reels.map((reel) => (
                  <motion.div
                    key={reel.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    className="flex flex-col gap-3 rounded-2xl border-[1.5px] border-[#0A0A0A] bg-white p-4 sm:flex-row sm:items-center sm:justify-between hard-shadow"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[#F4F2ED]">
                          {reel.category}
                        </span>
                        <span className="text-xs font-semibold text-[#6B6B6B]">
                          {reel.industry} • {reel.duration}
                        </span>
                        {reel.instagramShortcode && (
                          <span className="rounded-full bg-[#FFD21F] border border-[#0A0A0A] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em]">
                            IG Embed: {reel.instagramShortcode}
                          </span>
                        )}
                      </div>

                      <h2 className="font-display mt-1.5 text-xl tracking-[-0.02em] truncate">
                        {reel.title}
                        <span className="text-[#FF1E1E]">.</span>
                      </h2>
                      <p className="text-xs text-[#6B6B6B] truncate">
                        {reel.instagramUrl}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <a
                        href={reel.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full border-[1.5px] border-[#0A0A0A] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.08em] hover:bg-[#0A0A0A] hover:text-[#F4F2ED] transition-colors duration-200"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        <span>Open</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDelete(reel.id)}
                        aria-label={`Delete ${reel.title}`}
                        className="inline-flex items-center justify-center rounded-full border-[1.5px] border-[#0A0A0A] p-2 text-[#FF1E1E] hover:bg-[#FF1E1E] hover:text-white transition-colors duration-200 cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
