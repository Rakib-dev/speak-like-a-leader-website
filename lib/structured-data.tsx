import { site } from "@/content/site";
import type { Programme } from "@/content/programmes";
import { absoluteUrl } from "./seo";

/*
 * Structured data (JSON-LD): a machine-readable summary that helps Google and AI tools
 * understand who we are and what each page offers. It only states facts already shown
 * on the page: no ratings, prices, credentials or claims that haven't been confirmed.
 */

const ORG_ID = absoluteUrl("/#organization");
const PERSON_ID = absoluteUrl("/about#founder");
const WEBSITE_ID = absoluteUrl("/#website");

const sameAs = () => Object.values(site.social).filter((v): v is string => Boolean(v));

export function organizationSchema() {
  const links = sameAs();
  return {
    "@type": "EducationalOrganization",
    "@id": ORG_ID,
    name: site.name,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/apple-icon"),
    description: site.description,
    slogan: site.tagline,
    founder: { "@id": PERSON_ID },
    ...(site.contact.email ? { email: site.contact.email } : {}),
    ...(links.length ? { sameAs: links } : {}),
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    name: site.name,
    url: absoluteUrl("/"),
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

export function founderSchema() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.founder.name,
    jobTitle: site.founder.role,
    worksFor: { "@id": ORG_ID },
    url: absoluteUrl("/about"),
  };
}

export function courseSchema(p: Programme, path: string) {
  return {
    "@type": "Course",
    name: p.title,
    description: p.summary,
    url: absoluteUrl(path),
    provider: { "@id": ORG_ID },
    inLanguage: "en",
    teaches: p.outcomes,
  };
}

export function articleSchema(a: { title: string; summary: string; published: string; path: string }) {
  return {
    "@type": "Article",
    headline: a.title,
    description: a.summary,
    datePublished: a.published,
    url: absoluteUrl(a.path),
    mainEntityOfPage: absoluteUrl(a.path),
    image: absoluteUrl(`${a.path}/opengraph-image`),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    inLanguage: "en",
  };
}

export function breadcrumbSchema(items: { label: string; href?: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.label,
      ...(c.href ? { item: absoluteUrl(c.href) } : {}),
    })),
  };
}

/** Writes structured data into the page. `<` is escaped so text can never break out of the script tag. */
export function JsonLd({ data }: { data: object | object[] }) {
  const payload = Array.isArray(data)
    ? { "@context": "https://schema.org", "@graph": data }
    : { "@context": "https://schema.org", ...data };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload).replace(/</g, "\\u003c") }}
    />
  );
}
