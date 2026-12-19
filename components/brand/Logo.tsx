import { cn } from "@/lib/cn";

/*
 * Interim brand marks, built in code so they stay sharp at any size.
 * They can be replaced by a professionally designed logo later without touching other files.
 */

/** "SL" monogram inside a thin square frame. Inherits the current text colour. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden className={cn("shrink-0", className)} fill="none">
      <rect x="1" y="1" width="46" height="46" rx="3" stroke="currentColor" strokeWidth="1.5" />
      <text
        x="24"
        y="31"
        textAnchor="middle"
        fill="currentColor"
        style={{ font: "700 19px var(--font-manrope), sans-serif", letterSpacing: "-0.5px" }}
      >
        SL
      </text>
      <path d="M14 37.5h20" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Full wordmark: monogram + name. `tone` sets colours for light or dark backgrounds. */
export function Logo({
  tone = "dark",
  className,
}: {
  /** "dark" = navy text for light backgrounds; "light" = ivory text for dark backgrounds. */
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-3",
        tone === "dark" ? "text-navy" : "text-ivory",
        className,
      )}
    >
      <Monogram className={cn("size-9", tone === "dark" ? "text-gold-deep" : "text-gold")} />
      <span className="flex flex-col leading-none whitespace-nowrap">
        <span className="font-display text-[1.05rem] font-extrabold tracking-[-0.02em]">
          Speak Like a Leader
        </span>
        <span
          className={cn(
            "mt-1 font-sans text-[0.6875rem] font-semibold tracking-[0.14em] uppercase",
            tone === "dark" ? "text-ink-muted" : "text-mist",
          )}
        >
          by Md. Rakib Hossain
        </span>
      </span>
    </span>
  );
}
