export function extractInstagramShortcode(rawUrl: string): string | undefined {
  const trimmed = rawUrl.trim();
  if (!trimmed) return undefined;

  const match = trimmed.match(
    /instagram\.com\/(?:reel|reels|p)\/([A-Za-z0-9_-]+)/i
  );
  return match?.[1];
}

export function normalizeInstagramUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (!trimmed) return "https://www.instagram.com/keydabmedia/";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}
