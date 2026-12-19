import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Card: white panel with a hairline border.
 * `interactive` adds a gentle lift on hover, for cards that link somewhere.
 */
export function Card({
  as: Tag = "div",
  interactive,
  className,
  children,
}: {
  as?: ElementType;
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      data-surface="light"
      className={cn(
        "relative rounded-card border border-line p-7 text-ink md:p-8",
        // White by default; a background passed in className (e.g. bg-ivory) replaces it.
        !/(^|\s)bg-/.test(className ?? "") && "bg-white",
        interactive &&
          "transition-[box-shadow,transform,border-color] duration-300 ease-out-soft hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-lift focus-within:shadow-lift",
        className,
      )}
    >
      {children}
    </Tag>
  );
}

/** Small label chip, e.g. audience tags on programme cards. */
export function Badge({
  tone = "light",
  className,
  children,
}: {
  tone?: "light" | "dark" | "gold";
  className?: string;
  children: ReactNode;
}) {
  const tones = {
    light: "border-line bg-ivory text-ink-muted",
    dark: "border-line-dark bg-white/5 text-mist",
    gold: "border-gold/40 bg-gold-soft/60 text-gold-deep",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Round, outlined icon holder used in feature lists and cards. */
export function IconMark({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-gold/50 text-(--tone-accent)",
        className,
      )}
    >
      {children}
    </span>
  );
}
