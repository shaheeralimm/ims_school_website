import "server-only";

export function getSiteOrigin() {
  const previewHost = process.env.VERCEL_ENV === "preview" ? process.env.VERCEL_URL : undefined;
  const value = previewHost ? "https://" + previewHost : process.env.SITE_URL;
  if (!value) return undefined;

  try {
    const url = new URL(value);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (
      (url.protocol === "https:" || (url.protocol === "http:" && local)) &&
      !url.username && !url.password && url.pathname === "/" && !url.search && !url.hash
    ) {
      return url.origin;
    }
  } catch {
    return undefined;
  }
}

export function isPublicRelease() {
  const origin = getSiteOrigin();
  return process.env.SITE_INDEXABLE === "true" && process.env.VERCEL_ENV !== "preview" && origin?.startsWith("https:") === true;
}
