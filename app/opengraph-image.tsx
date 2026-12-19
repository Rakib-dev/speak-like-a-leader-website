import { brandImage, ogSize } from "@/lib/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = ogSize;
export const contentType = "image/png";

/** Default share image for every page that doesn't have its own. */
export default function Image() {
  return brandImage({ eyebrow: `Founded by ${site.founder.name}`, title: "Leadership communication & professional development" });
}
