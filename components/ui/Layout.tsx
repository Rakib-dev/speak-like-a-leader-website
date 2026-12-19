import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Centres content and keeps a consistent maximum width and side padding. */
export function Container({
  className,
  narrow,
  children,
}: {
  className?: string;
  /** Use the narrower reading width (about 68 characters per line). */
  narrow?: boolean;
  children: ReactNode;
}) {
  return (
    <div
      className={cn(
        "mx-auto w-full px-5 sm:px-8 lg:px-10",
        narrow ? "max-w-prose" : "max-w-site",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type Tone = "ivory" | "white" | "navy" | "teal";

const tones: Record<Tone, string> = {
  ivory: "bg-ivory text-ink",
  white: "bg-white text-ink",
  navy: "bg-navy text-ivory",
  teal: "bg-teal text-ivory",
};

const spacing = {
  none: "",
  sm: "py-14 md:py-20",
  md: "py-20 md:py-28",
  lg: "py-24 md:py-36",
} as const;

/**
 * A full-width page band. `tone` sets the background and text colours;
 * dark tones mark themselves with data-surface="dark" so children (eyebrows,
 * muted text, focus rings) pick the right colours automatically (see globals.css).
 */
export function Section({
  tone = "ivory",
  space = "md",
  as: Tag = "section",
  className,
  children,
  ...rest
}: {
  tone?: Tone;
  space?: keyof typeof spacing;
  as?: ElementType;
  className?: string;
  children: ReactNode;
} & Omit<ComponentPropsWithoutRef<"section">, "className" | "children">) {
  const dark = tone === "navy" || tone === "teal";
  return (
    <Tag
      data-surface={dark ? "dark" : "light"}
      data-tone={tone}
      className={cn("relative", tones[tone], spacing[space], className)}
      {...rest}
    >
      {children}
    </Tag>
  );
}
