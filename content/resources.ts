/**
 * Free resources index. The article text itself is added in Stage 5.
 * Each entry here becomes a card and, later, a page at /resources/[slug].
 */
export type ResourceType = "Guide" | "Article" | "Worksheet";

export type Resource = {
  slug: string;
  title: string;
  summary: string;
  type: ResourceType;
  readingMinutes: number;
  /** ISO publication date. Update when the article goes live. */
  published: string;
  relatedProgramme?: string;
};

export const resources: Resource[] = [
  {
    slug: "three-part-structure-for-any-talk",
    title: "A three-part structure for any talk",
    summary: "A simple, reliable way to organise what you say, from a two-minute update to a keynote.",
    type: "Guide",
    readingMinutes: 5,
    published: "2026-12-19",
    relatedProgramme: "speak-with-confidence",
  },
  {
    slug: "feedback-that-helps",
    title: "How to give feedback that actually helps",
    summary: "Make feedback specific, balanced and easy to act on, without damaging trust.",
    type: "Article",
    readingMinutes: 6,
    published: "2026-12-19",
    relatedProgramme: "communicate-to-lead",
  },
  {
    slug: "tell-me-about-yourself",
    title: "Answering “Tell me about yourself” with clarity",
    summary: "A structured approach to the interview question that sets the tone for everything after it.",
    type: "Worksheet",
    readingMinutes: 4,
    published: "2026-12-19",
    relatedProgramme: "career-ready-professional",
  },
];

export const resourceHref = (slug: string) => `/resources/${slug}`;

export function latestResources(count = 3) {
  return [...resources].sort((a, b) => b.published.localeCompare(a.published)).slice(0, count);
}
