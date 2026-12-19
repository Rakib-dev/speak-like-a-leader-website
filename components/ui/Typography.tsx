import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Eyebrow: the small uppercase label above a heading, led by a short gold rule.
 * Colour follows the nearest surface: gold-deep on light, gold on dark.
 */
export function Eyebrow({
  children,
  number,
  className,
}: {
  children: ReactNode;
  /** Optional editorial number, e.g. "01". */
  number?: string;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-sans text-eyebrow font-semibold uppercase",
        "text-(--tone-accent)",
        className,
      )}
    >
      <span aria-hidden className="h-px w-8 bg-current" />
      {number && <span className="tabular-nums">{number}</span>}
      <span>{children}</span>
    </p>
  );
}

type Level = "h1" | "h2" | "h3" | "h4";
type Size = "display" | "h1" | "h2" | "h3";

const sizes: Record<Size, string> = {
  display: "text-display font-extrabold",
  h1: "text-h1 font-extrabold",
  h2: "text-h2 font-bold",
  h3: "text-h3 font-semibold",
};

/**
 * Heading: separates meaning (`as`, which matters for SEO and screen readers)
 * from appearance (`size`), so a visually large heading can still be the right level.
 */
export function Heading({
  as: Tag = "h2",
  size,
  className,
  children,
}: {
  as?: Level;
  size?: Size;
  className?: string;
  children: ReactNode;
}) {
  const resolved: Size = size ?? (Tag === "h4" ? "h3" : Tag);
  return <Tag className={cn("font-display text-current", sizes[resolved], className)}>{children}</Tag>;
}

/** Larger introductory paragraph under a heading. */
export function Lead({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <p
      className={cn(
        "text-lead text-(--tone-muted)",
        className,
      )}
    >
      {children}
    </p>
  );
}

/** Gold text accent inside a heading (gold-deep on light backgrounds for legibility). */
export function Accent({ children }: { children: ReactNode }) {
  return (
    <span className="text-(--tone-accent)">{children}</span>
  );
}

/** Thin decorative rule. */
export function Rule({ className }: { className?: string }) {
  return (
    <hr
      className={cn(
        "border-0 border-t border-(--tone-line)",
        className,
      )}
    />
  );
}
