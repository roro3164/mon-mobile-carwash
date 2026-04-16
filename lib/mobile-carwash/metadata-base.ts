/** URL canonique pour Open Graph / metadataBase (NEXT_PUBLIC_SITE_URL en prod). */
export function getMobileCarWashMetadataBase(): URL {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && /^https?:\/\//i.test(raw)) {
    try {
      return new URL(raw.endsWith("/") ? raw.slice(0, -1) : raw);
    } catch {
      /* fallthrough */
    }
  }
  return new URL("https://example.com");
}
