import type { APIRequestContext } from "@playwright/test";

export const MOCK = "http://localhost:3201";

/** Every public page. Kept in step with app/sitemap.ts by the sitemap test. */
export const publicPages = [
  "/",
  "/about",
  "/programmes",
  "/programmes/speak-with-confidence",
  "/programmes/communicate-to-lead",
  "/programmes/career-ready-professional",
  "/programmes/corporate-learning-solutions",
  "/corporate-training",
  "/resources",
  "/resources/three-part-structure-for-any-talk",
  "/resources/feedback-that-helps",
  "/resources/tell-me-about-yourself",
  "/testimonials",
  "/contact",
  "/privacy-policy",
  "/terms",
];

type Sent = { path: string; auth: string; body: Record<string, unknown> };

/** What the stand-in mail service received, optionally only items mentioning `text`. */
export async function sent(request: APIRequestContext, text?: string): Promise<Sent[]> {
  const all = (await (await request.get(`${MOCK}/_log`)).json()) as Sent[];
  return text ? all.filter((e) => JSON.stringify(e.body).includes(text)) : all;
}

/** A unique marker so parallel tests can find their own emails. */
export const marker = (label: string) => `${label}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

/** Each test pretends to come from its own visitor, so the per-visitor rate limit doesn't interfere. */
export const visitor = () => ({ "x-real-ip": `10.${rand()}.${rand()}.${rand()}` });
const rand = () => Math.floor(Math.random() * 250) + 1;
