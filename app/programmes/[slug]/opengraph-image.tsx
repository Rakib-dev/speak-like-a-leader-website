import { getProgramme, programmes } from "@/content/programmes";
import { brandImage, ogSize } from "@/lib/og";

export const alt = "Programme overview from Speak Like a Leader";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProgramme(slug);
  return brandImage({ eyebrow: "Programme", title: p?.title ?? "Programmes" });
}
