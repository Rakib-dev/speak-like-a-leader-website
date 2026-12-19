import { getResource, resources } from "@/content/resources";
import { brandImage, ogSize } from "@/lib/og";

export const alt = "Free resource from Speak Like a Leader";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const r = getResource(slug);
  return brandImage({ eyebrow: "Free resource", title: r?.title ?? "Resources" });
}
