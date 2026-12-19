import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { whatsappHref } from "@/lib/contact";

/**
 * Slim bar fixed to the bottom of small screens, so the next step is always one tap away.
 * WhatsApp appears automatically once a number is added to content/site.ts.
 */
export function MobileActionBar() {
  const whatsapp = whatsappHref("Hello, I'd like to know more about Speak Like a Leader.");
  return (
    <div
      data-surface="light"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ivory/95 px-4 py-3 backdrop-blur-md sm:hidden"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className={whatsapp ? "grid grid-cols-2 gap-3" : "grid"}>
        {whatsapp && (
          <Button
            href={whatsapp}
            variant="outline"
            size="sm"
            icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
          >
            WhatsApp
          </Button>
        )}
        <Button href="/contact" size="sm" arrow>
          Enquire
        </Button>
      </div>
    </div>
  );
}
