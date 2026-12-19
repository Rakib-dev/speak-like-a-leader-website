"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { FormStatus } from "@/components/ui/Form";

type State = { status: "idle" | "submitting" | "success" | "error"; message?: string };

/**
 * Newsletter sign-up. Sends the email address to /api/subscribe, which passes it
 * to the newsletter provider (connected in Stage 7). Includes a hidden "honeypot"
 * field that people never see but spam bots tend to fill in.
 */
export function NewsletterForm() {
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: "submitting" });
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const body = (await res.json().catch(() => ({}))) as { message?: string };
      if (!res.ok) throw new Error(body.message ?? "Sign-up isn't available just yet. Please try again soon.");
      form.reset();
      setState({
        status: "success",
        message: body.message ?? "Thank you. Please check your inbox to confirm your subscription.",
      });
    } catch (err) {
      setState({
        status: "error",
        message:
          err instanceof Error && err.message !== "Failed to fetch"
            ? err.message
            : "Something went wrong. Please check your connection and try again.",
      });
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate={false} className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Your email address"
          className="h-14 w-full rounded-xs sm:flex-1 border border-line bg-white px-5 text-base text-ink placeholder:text-ink-muted/70 focus:border-navy focus:ring-4 focus:ring-gold/25 focus:outline-none"
        />
        {/* Honeypot: hidden from people and screen readers */}
        <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="newsletter-website">Company website</label>
          <input id="newsletter-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
        <Button type="submit" size="lg" disabled={state.status === "submitting"} className="sm:w-auto">
          {state.status === "submitting" ? "Subscribing…" : "Subscribe"}
        </Button>
      </div>
      <p className="text-sm text-ink-muted">
        By subscribing you agree to receive emails from Speak Like a Leader. See our{" "}
        <Link href="/privacy-policy" className="font-medium text-navy underline decoration-gold underline-offset-4">
          Privacy Policy
        </Link>
        .
      </p>
      <div aria-live="polite">
        {(state.status === "success" || state.status === "error") && (
          <FormStatus status={state.status}>{state.message}</FormStatus>
        )}
      </div>
    </form>
  );
}
