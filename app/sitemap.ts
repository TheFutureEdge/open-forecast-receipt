import type { MetadataRoute } from "next";

// The proxy returns Gone. No legacy inventory is available behind it.
export default function sitemap(): MetadataRoute.Sitemap {
  return [];
}
