/**
 * Site-wide settings: the single source of truth for names and contact details.
 *
 * Values set to `null` are waiting for real information from the founder.
 * Components hide anything that is still `null`, so nothing invented ever appears on the site.
 */
export const site = {
  name: "Speak Like a Leader",
  shortName: "SLL",
  tagline: "Think Clearly. Speak Confidently. Lead Effectively.",
  description:
    "A leadership communication and professional development platform that develops confident communicators, effective leaders and workplace-ready professionals through practical, research-informed learning.",
  founder: {
    name: "Md. Rakib Hossain",
    role: "Founder",
  },
  /**
   * Live site address. Set NEXT_PUBLIC_SITE_URL in Vercel once the domain is chosen.
   * Until then, on Vercel it falls back to the project's live Vercel address.
   */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  locale: "en_GB",
  contact: {
    email: null as string | null, // e.g. "hello@yourdomain.com"
    /** WhatsApp number in international format, digits only, e.g. "8801XXXXXXXXX". */
    whatsapp: null as string | null,
    responseTime: null as string | null, // e.g. "within two working days"
  },
  /** Details for the Privacy Policy and Terms. Set `reviewed` to true once a lawyer has checked them. */
  legal: {
    businessName: null as string | null, // registered business or trading name, if different
    city: null as string | null, // e.g. "Dhaka, Bangladesh"
    jurisdiction: null as string | null, // governing law, e.g. "Bangladesh"
    lastUpdated: "2026-12-19",
    reviewed: false,
  },
  social: {
    linkedin: null as string | null,
    facebook: null as string | null,
    instagram: null as string | null,
    youtube: null as string | null,
  },
} as const;
