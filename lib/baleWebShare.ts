/**
 * Bale `web.bale.ai/share/url` expects `url` to be a real http(s) URL and `text` for the message.
 * Full share text often embeds the same URL on its own line — remove that line instead of
 * fragile `.replace(href)` (trailing slash / encoding mismatches).
 */
function normalizeUrlForCompare(value: string) {
  return value.trim().replace(/\/$/, "");
}

export function stripShareUrlLineFromBody(
  fullShareText: string,
  shareUrl: string,
): string {
  const target = normalizeUrlForCompare(shareUrl);
  if (!target) return fullShareText.trim();

  return fullShareText
    .split("\n")
    .filter((line) => normalizeUrlForCompare(line) !== target)
    .join("\n")
    .trim();
}

export function buildBaleWebShareUrl(shareUrl: string, fullShareText: string) {
  const text = stripShareUrlLineFromBody(fullShareText, shareUrl);
  return `https://web.bale.ai/share/url?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(text)}`;
}
