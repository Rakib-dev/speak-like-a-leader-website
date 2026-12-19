"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Form";
import { interestOptions, roleOptions } from "@/content/forms";
import { useFormSubmit } from "@/lib/useFormSubmit";
import { ConsentField, Honeypot, SubmitMessage } from "./shared";

/**
 * General contact form, also used for programme enquiries:
 * pass `programme` (a slug) to pre-select the programme and give the form a unique id.
 */
export function ContactForm({ programme, idPrefix = "contact" }: { programme?: string; idPrefix?: string }) {
  const { state, onSubmit } = useFormSubmit(
    "/api/contact",
    "Thank you. Your message has been sent and we will reply by email.",
  );
  const err = state.fieldErrors ?? {};
  const submitting = state.status === "submitting";

  return (
    <form onSubmit={onSubmit} className="relative grid gap-6 md:grid-cols-2" aria-describedby={`${idPrefix}-required-note`}>
      <p id={`${idPrefix}-required-note`} className="text-sm text-ink-muted md:col-span-2">
        Fields marked <span className="text-gold-deep">*</span> are required.
      </p>
      <Input id={`${idPrefix}-name`} name="name" label="Full name" required autoComplete="name" maxLength={100} error={err.name} />
      <Input id={`${idPrefix}-email`} name="email" type="email" label="Email" required autoComplete="email" maxLength={200} error={err.email} />
      <Input id={`${idPrefix}-phone`} name="phone" type="tel" label="Phone / WhatsApp" optional autoComplete="tel" maxLength={30} error={err.phone} />
      <Select id={`${idPrefix}-role`} name="role" label="I am a…" required options={roleOptions} error={err.role} />
      <div className="md:col-span-2">
        <Select
          id={`${idPrefix}-interest`}
          name="interest"
          label="I'm interested in"
          required
          options={interestOptions}
          defaultValue={programme ?? ""}
          error={err.interest}
        />
      </div>
      <div className="md:col-span-2">
        <Textarea
          id={`${idPrefix}-message`}
          name="message"
          label="Message"
          required
          maxLength={3000}
          placeholder="Tell us a little about your goals and any questions you have."
          error={err.message}
        />
      </div>
      <Honeypot />
      <div className="md:col-span-2">
        <ConsentField error={err.consent} />
      </div>
      <div className="flex flex-col gap-4 md:col-span-2">
        <Button
          type="submit"
          size="lg"
          disabled={submitting}
          className="self-start"
          icon={<Send aria-hidden className="size-4" strokeWidth={1.75} />}
        >
          {submitting ? "Sending…" : "Send message"}
        </Button>
        <SubmitMessage state={state} />
      </div>
    </form>
  );
}
