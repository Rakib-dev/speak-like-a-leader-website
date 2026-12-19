import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/*
 * Tells search engines what they may visit, served at /robots.txt.
 * Vercel preview copies of the site (VERCEL_ENV = "preview") are kept out of search results,
 * so only the live site is indexed.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
