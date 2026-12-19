"use client";

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { useFormSubmit } from "@/lib/useFormSubmit";
import { Honeypot, SubmitMessage } from "./shared";

/**
 * Newsletter sign-up. Sends the email address to /api/subscribe, which passes it
 * to the newsletter service. Uses the same submit logic and spam protection as the other forms.
 */
export function NewsletterForm() {
  const { state, onSubmit } = useFormSubmit(
    "/api/subscribe",
    "Thank you. Please check your inbox to confirm your subscription.",
  );

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          maxLength={200}
          autoComplete="email"
          placeholder="Your email address"
          aria-invalid={state.fieldErrors?.email ? true : undefined}
          className="h-14 w-full rounded-xs border border-line bg-white px-5 text-base text-ink placeholder:text-ink-muted/70 focus:border-navy focus:ring-4 focus:ring-gold/25 focus:outline-none sm:flex-1"
        />
        <Honeypot />
        <Button type="submit" size="lg" disabled={state.status === "submitting"} className="sm:w-auto">
          {state.status === "submitting" ? "Subscribing…" : "Subscribe"}
        </Button>
      </div>
      <p className="text-sm text-ink-muted">
        By subscribing you agree to receive emails from Speak Like a Leader. You can unsubscribe at any time. See our{" "}
        <Link href="/privacy-policy" className="font-medium text-navy underline decoration-gold underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
      <SubmitMessage state={state} />
    </form>
  );
}
