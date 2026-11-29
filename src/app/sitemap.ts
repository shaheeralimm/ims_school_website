import type { MetadataRoute } from "next";
import { nav } from "@/lib/site";
import { getSiteOrigin, isPublicRelease } from "@/lib/urls";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteOrigin();
  if (!origin || !isPublicRelease()) return [];

  return nav.map(({ href }) => ({ url: new URL(href, origin).href }));
}
