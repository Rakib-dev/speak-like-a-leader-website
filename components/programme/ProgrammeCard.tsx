import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Badge, Card, IconMark } from "@/components/ui/Card";
import { icons } from "@/components/ui/icons";
import { programmeHref, type Programme } from "@/content/programmes";

/**
 * Programme summary card. The whole card is clickable (via the stretched title link),
 * while keeping a single, meaningful link for screen readers.
 */
export function ProgrammeCard({ programme, index }: { programme: Programme; index: number }) {
  const Icon = icons[programme.icon];
  return (
    <Card as="article" interactive className="group flex h-full flex-col">
      <div className="flex items-start justify-between">
        <IconMark>
          <Icon className="size-5" strokeWidth={1.5} />
        </IconMark>
        <span className="font-display text-sm font-bold text-gold-deep tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-7 font-display text-h3 font-bold">
        <Link
          href={programmeHref(programme.slug)}
          className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-gold-deep"
        >
          {programme.title}
        </Link>
      </h3>
      <p className="mt-3 text-ink-muted">{programme.promise}</p>
      <ul className="mt-6 grid gap-2.5">
        {programme.highlights.map((h) => (
          <li key={h} className="flex gap-3 text-[0.95rem]">
            <Check aria-hidden className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={2} />
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {programme.audienceTags.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>
      <div className="mt-auto pt-8">
        <span className="inline-flex items-center gap-2 border-t border-line pt-5 font-display text-[0.95rem] font-semibold text-navy">
          View programme
          <ArrowRight
            aria-hidden
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            strokeWidth={1.75}
          />
        </span>
      </div>
    </Card>
  );
}
