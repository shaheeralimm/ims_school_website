import type { MetadataRoute } from "next";
import { getSiteOrigin, isPublicRelease } from "@/lib/urls";

export default function robots(): MetadataRoute.Robots {
  if (!isPublicRelease()) return { rules: { userAgent: "*", disallow: "/" } };

  return {
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: getSiteOrigin() + "/sitemap.xml",
  };
}
