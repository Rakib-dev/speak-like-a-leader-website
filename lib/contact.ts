import { site } from "@/content/site";

/**
 * WhatsApp "click to chat" link with an optional pre-filled message.
 * Returns null until a WhatsApp number is set in content/site.ts, so buttons hide themselves.
 */
export function whatsappHref(message?: string): string | null {
  const number = site.contact.whatsapp?.replace(/\D/g, "");
  if (!number) return null;
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

/** mailto: link, or null until an email address is set. */
export function emailHref(subject?: string): string | null {
  const email = site.contact.email;
  if (!email) return null;
  return `mailto:${email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;
}

/** Social profiles that have been filled in, in display order. */
export function socialLinks() {
  const labels = { linkedin: "LinkedIn", facebook: "Facebook", instagram: "Instagram", youtube: "YouTube" } as const;
  return (Object.keys(labels) as Array<keyof typeof labels>)
    .filter((key) => site.social[key])
    .map((key) => ({ key, label: labels[key], href: site.social[key] as string }));
}
