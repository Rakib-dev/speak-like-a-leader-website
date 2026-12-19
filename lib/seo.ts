import type { Metadata } from "next";
import { site } from "@/content/site";

/*
 * One place to build each page's search and social-sharing details.
 * Why: in Next.js a page's `openGraph` replaces the layout's entirely, so every page
 * needs the full set (title, description, address, site name) or links shared on
 * LinkedIn, Facebook or WhatsApp show the wrong title.
 */
/*
 * The site-wide share image (app/opengraph-image.tsx). Pages that set their own sharing details
 * lose the inherited image, so it is named here. Programme and article pages pass `image` to use
 * their own generated image instead.
 */
const defaultImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` };

export function pageMetadata(opts: {
  /** Short page title; " | Speak Like a Leader" is added automatically. */
  title: string;
  description: string;
  /** Path of the page, e.g. "/about". */
  path: string;
  /** Use the title exactly as given, without the site name added (home page). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
  noindex?: boolean;
  /** Path of this page's own share image, e.g. "/programmes/x/opengraph-image". */
  image?: string;
}): Metadata {
  const image = opts.image ? { ...defaultImage, url: opts.image, alt: opts.title } : defaultImage;
  const fullTitle = opts.absoluteTitle ? opts.title : `${opts.title} | ${site.name}`;
  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph: {
      type: opts.type ?? "website",
      title: fullTitle,
      description: opts.description,
      url: opts.path,
      siteName: site.name,
      locale: site.locale,
      images: [image],
      ...(opts.publishedTime ? { publishedTime: opts.publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title: fullTitle, description: opts.description, images: [image.url] },
    ...(opts.noindex ? { robots: { index: false, follow: false } } : {}),
  };
}

/** Full address of a page, for structured data and the sitemap. */
export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
