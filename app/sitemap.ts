import type { MetadataRoute } from "next";
import { programmeHref, programmes } from "@/content/programmes";
import { resourceHref, resources } from "@/content/resources";
import { publishedTestimonials } from "@/content/testimonials";
import { absoluteUrl } from "@/lib/seo";

/*
 * The list of pages search engines should know about, served at /sitemap.xml.
 * New programmes and articles appear here automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/programmes", priority: 0.9 },
    { path: "/corporate-training", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/resources", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
    // Listed only once there are real testimonials to show (until then the page is hidden from search).
    ...(publishedTestimonials.length ? [{ path: "/testimonials", priority: 0.5 }] : []),
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
  ];

  return [
    ...pages.map((p) => ({ url: absoluteUrl(p.path), priority: p.priority })),
    ...programmes.map((p) => ({ url: absoluteUrl(programmeHref(p.slug)), priority: 0.8 })),
    ...resources.map((r) => ({ url: absoluteUrl(resourceHref(r.slug)), lastModified: r.published, priority: 0.6 })),
  ];
}
