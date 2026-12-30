import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { ReelCategory, ReelItem } from "@/data/reels";
import {
  extractInstagramShortcode,
  normalizeInstagramUrl,
} from "@/lib/instagram";

const STORE_PATH = path.join(process.cwd(), "src", "data", "reels-store.json");

const CATEGORY_ACCENT: Record<ReelCategory, string> = {
  Social: "#FF7A1A",
  Engagement: "#FF1E1E",
  Performance: "#FF1E1E",
  "3D Videos": "#FFD21F",
};

async function readStore(): Promise<ReelItem[]> {
  const raw = await fs.readFile(STORE_PATH, "utf-8");
  return JSON.parse(raw) as ReelItem[];
}

async function writeStore(reels: ReelItem[]): Promise<void> {
  await fs.writeFile(STORE_PATH, JSON.stringify(reels, null, 2) + "\n", "utf-8");
}

export async function GET() {
  try {
    const reels = await readStore();
    return NextResponse.json({ reels });
  } catch {
    return NextResponse.json(
      { error: "Failed to load reels" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<ReelItem>;
    const rawUrl = (body.instagramUrl || "").trim();

    if (!rawUrl || !rawUrl.toLowerCase().includes("instagram.com")) {
      return NextResponse.json(
        { error: "Please paste a valid Instagram reel or post link." },
        { status: 400 }
      );
    }

    const instagramUrl = normalizeInstagramUrl(rawUrl);
    const instagramShortcode = extractInstagramShortcode(instagramUrl);
    const category: ReelCategory =
      body.category && body.category in CATEGORY_ACCENT
        ? body.category
        : "Engagement";

    const newReel: ReelItem = {
      id: `reel-${Date.now()}`,
      title: (body.title || "").trim() || "New KeyDab Reel",
      category,
      industry: (body.industry || "").trim() || "Interiors",
      instagramUrl,
      ...(instagramShortcode ? { instagramShortcode } : {}),
      thumbnail: (body.thumbnail || "").trim(),
      duration: (body.duration || "").trim() || "0:30",
      hook:
        (body.hook || "").trim() ||
        "Watch our latest reel live on @keydabmedia.",
      accentColor: CATEGORY_ACCENT[category],
    };

    const reels = await readStore();
    const updated = [newReel, ...reels];
    await writeStore(updated);

    return NextResponse.json({ reel: newReel, reels: updated }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to save reel" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const id = req.nextUrl.searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing reel id" }, { status: 400 });
    }

    const reels = await readStore();
    const updated = reels.filter((r) => r.id !== id);
    await writeStore(updated);

    return NextResponse.json({ reels: updated });
  } catch {
    return NextResponse.json(
      { error: "Failed to delete reel" },
      { status: 500 }
    );
  }
}
