import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { breadcrumbSchema, JsonLd } from "@/lib/structured-data";

export type Crumb = { label: string; href?: string };

/**
 * "Home › Programmes › …" trail. The last item is the current page and is not a link.
 * Also tells search engines about the trail, so results can show it instead of a bare address.
 */
export function Breadcrumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Home", href: "/" }, ...items];
  return (
    <nav aria-label="Breadcrumb">
      <JsonLd data={breadcrumbSchema(all)} />
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-(--tone-muted)">
        {all.map((c, i) => {
          const last = i === all.length - 1;
          return (
            <li key={c.label} className="flex items-center gap-1.5">
              {c.href && !last ? (
                <Link href={c.href} className="inline-block py-1 hover:text-(--tone-accent)">
                  {c.label}
                </Link>
              ) : (
                <span aria-current={last ? "page" : undefined} className={last ? "text-current" : undefined}>
                  {c.label}
                </span>
              )}
              {!last && <ChevronRight aria-hidden className="size-3.5 opacity-60" strokeWidth={1.75} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
