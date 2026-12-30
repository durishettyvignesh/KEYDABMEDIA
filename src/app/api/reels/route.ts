import { NextRequest, NextResponse } from "next/server";
import { promises as fs } from "fs";
import os from "os";
import path from "path";
import { REELS, type ReelCategory, type ReelItem } from "@/data/reels";
import {
  extractInstagramShortcode,
  normalizeInstagramUrl,
} from "@/lib/instagram";

const STORE_PATH = path.join(process.cwd(), "src", "data", "reels-store.json");
const TMP_STORE_PATH = path.join(os.tmpdir(), "keydab-reels-store.json");

const CATEGORY_ACCENT: Record<ReelCategory, string> = {
  Social: "#FF7A1A",
  Engagement: "#FF1E1E",
  Performance: "#FF1E1E",
  "3D Videos": "#FFD21F",
};

let memoryStore: ReelItem[] | null = null;

async function readStore(): Promise<ReelItem[]> {
  if (memoryStore) return memoryStore;

  for (const filePath of [TMP_STORE_PATH, STORE_PATH]) {
    try {
      const raw = await fs.readFile(filePath, "utf-8");
      const parsed = JSON.parse(raw) as ReelItem[];
      if (Array.isArray(parsed)) {
        memoryStore = parsed;
        return parsed;
      }
    } catch {
      // Try next fallback
    }
  }

  memoryStore = [...REELS];
  return memoryStore;
}

async function writeStore(reels: ReelItem[]): Promise<"file" | "tmp" | "memory"> {
  memoryStore = reels;
  const payload = JSON.stringify(reels, null, 2) + "\n";

  try {
    await fs.writeFile(STORE_PATH, payload, "utf-8");
    return "file";
  } catch {
    try {
      await fs.writeFile(TMP_STORE_PATH, payload, "utf-8");
      return "tmp";
    } catch {
      return "memory";
    }
  }
}

export async function GET() {
  const reels = await readStore();
  return NextResponse.json({ reels });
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
    const storage = await writeStore(updated);

    return NextResponse.json(
      { reel: newReel, reels: updated, storage },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST /api/reels failed:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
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
  } catch (err) {
    console.error("DELETE /api/reels failed:", err);
    return NextResponse.json(
      { error: "Failed to delete reel" },
      { status: 500 }
    );
  }
}
