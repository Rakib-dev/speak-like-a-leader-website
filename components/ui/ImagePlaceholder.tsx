import { cn } from "@/lib/cn";
import { Monogram } from "@/components/brand/Logo";

/**
 * Stand-in for photographs that haven't been supplied yet.
 * It is clearly labelled as a placeholder, so no stock photo is ever passed off
 * as the founder or a real learner. Replace with next/image once photos are approved.
 */
export function ImagePlaceholder({
  label,
  ratio = "4/5",
  tone = "navy",
  className,
}: {
  /** What the real image will show, e.g. "Founder portrait". Also used as alt text. */
  label: string;
  /** CSS aspect ratio, e.g. "4/5", "16/9", "1/1". */
  ratio?: string;
  tone?: "navy" | "teal" | "ivory";
  className?: string;
}) {
  const tones = {
    navy: "bg-navy text-gold",
    teal: "bg-teal text-gold",
    ivory: "bg-ivory-200 text-gold-deep",
  };
  return (
    <div
      role="img"
      aria-label={`${label} (placeholder, photo to be supplied)`}
      style={{ aspectRatio: ratio }}
      className={cn("relative isolate overflow-hidden rounded-card", tones[tone], className)}
    >
      {/* Soft light and fine lines give depth without pretending to be a photo */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(120%_80%_at_80%_10%,rgb(184_149_98/0.28),transparent_60%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.07] bg-[repeating-linear-gradient(135deg,currentColor_0_1px,transparent_1px_14px)]"
      />
      <div className="flex h-full flex-col items-center justify-center gap-4 p-6 text-center">
        <Monogram className="size-14 opacity-90" />
        <p className="max-w-[16rem] font-sans text-eyebrow font-semibold uppercase opacity-80">
          {label}
        </p>
      </div>
    </div>
  );
}
