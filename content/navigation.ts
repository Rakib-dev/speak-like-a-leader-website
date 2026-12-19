import { programmeHref, programmes } from "./programmes";

export type NavItem = { label: string; href: string; children?: { label: string; href: string; description?: string }[] };

export const mainNav: NavItem[] = [
  { label: "About", href: "/about" },
  {
    label: "Programmes",
    href: "/programmes",
    children: programmes.map((p) => ({ label: p.title, href: programmeHref(p.slug), description: p.promise })),
  },
  { label: "Corporate Training", href: "/corporate-training" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  programmes: programmes.map((p) => ({ label: p.title, href: programmeHref(p.slug) })),
  company: [
    { label: "About", href: "/about" },
    { label: "Corporate Training", href: "/corporate-training" },
    { label: "Resources", href: "/resources" },
    { label: "Testimonials", href: "/testimonials" },
    { label: "Contact", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
};
