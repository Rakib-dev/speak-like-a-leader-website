import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Badge, Card } from "@/components/ui/Card";
import { resourceHref, type Resource } from "@/content/resources";

export function ResourceCard({ resource }: { resource: Resource }) {
  return (
    <Card as="article" interactive className="group flex h-full flex-col bg-ivory">
      <div className="flex items-center justify-between gap-4">
        <Badge tone="gold">{resource.type}</Badge>
        <span className="text-sm text-ink-muted">{resource.readingMinutes} min read</span>
      </div>
      <h3 className="mt-6 font-display text-xl leading-snug font-bold">
        <Link
          href={resourceHref(resource.slug)}
          className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold-deep"
        >
          {resource.title}
        </Link>
      </h3>
      <p className="mt-3 text-[0.95rem] text-ink-muted">{resource.summary}</p>
      <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-navy">
        Read {resource.type.toLowerCase()}
        <ArrowUpRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          strokeWidth={1.75}
        />
      </span>
    </Card>
  );
}
