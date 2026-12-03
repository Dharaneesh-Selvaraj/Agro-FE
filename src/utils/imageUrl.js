/**
 * Converts external HTTP(S) image URLs to same-origin `/api/image?url=...` paths
 * so browsers do not trigger Tracking Prevention storage warnings or hotlink blocks.
 */
export function getProxiedImageUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";

  const trimmed = rawUrl.trim();
  if (!trimmed) return "";

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("data:") ||
    trimmed.startsWith("blob:")
  ) {
    return trimmed;
  }

  if (/^https?:\/\//i.test(trimmed)) {
    return `/api/image?url=${encodeURIComponent(trimmed)}`;
  }

  return trimmed;
}
