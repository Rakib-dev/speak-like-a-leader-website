import { Plus } from "lucide-react";

/**
 * Frequently asked questions using native <details>/<summary>:
 * keyboard- and screen-reader-friendly with no JavaScript.
 */
export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  if (items.length === 0) return null;
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <details key={item.question} className="group py-1">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-semibold text-navy [&::-webkit-details-marker]:hidden">
            {item.question}
            <Plus
              aria-hidden
              strokeWidth={1.5}
              className="size-5 shrink-0 text-gold-deep transition-transform duration-200 group-open:rotate-45"
            />
          </summary>
          <p className="max-w-3xl pb-6 text-ink-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
