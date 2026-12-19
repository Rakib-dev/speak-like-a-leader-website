import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow, Heading, Lead } from "./Typography";

/**
 * Standard section opening: eyebrow, heading and optional intro.
 * `layout="split"` puts the intro beside the heading on large screens (editorial style).
 */
export function SectionHeader({
  eyebrow,
  number,
  title,
  intro,
  layout = "stacked",
  align = "left",
  action,
  className,
}: {
  eyebrow: string;
  number?: string;
  title: ReactNode;
  intro?: ReactNode;
  layout?: "stacked" | "split";
  align?: "left" | "center";
  action?: ReactNode;
  className?: string;
}) {
  if (layout === "split") {
    return (
      <div className={cn("grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10", className)}>
        <div className="lg:col-span-6">
          <Eyebrow number={number}>{eyebrow}</Eyebrow>
          <Heading className="mt-5">{title}</Heading>
        </div>
        <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:col-start-8">
          {intro && <Lead>{intro}</Lead>}
          {action}
        </div>
      </div>
    );
  }
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center [&_p:first-child]:justify-center", className)}>
      <Eyebrow number={number}>{eyebrow}</Eyebrow>
      <Heading className="mt-5">{title}</Heading>
      {intro && <Lead className="mt-5">{intro}</Lead>}
      {action && <div className="mt-8">{action}</div>}
    </div>
  );
}
