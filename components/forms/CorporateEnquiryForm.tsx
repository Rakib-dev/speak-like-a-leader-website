"use client";

import { Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Checkbox, Input, Select, Textarea } from "@/components/ui/Form";
import { formatOptions, teamSizeOptions, timelineOptions, trainingAreaOptions } from "@/content/forms";
import { useFormSubmit } from "@/lib/useFormSubmit";
import { ConsentField, Honeypot, SubmitMessage } from "./shared";

/** Corporate training enquiry: collects what's needed to prepare a useful first conversation. */
export function CorporateEnquiryForm() {
  const { state, onSubmit } = useFormSubmit(
    "/api/corporate",
    "Thank you. Your enquiry has been received and we will be in touch by email to arrange a conversation.",
  );
  const err = state.fieldErrors ?? {};
  const submitting = state.status === "submitting";

  return (
    <form onSubmit={onSubmit} className="relative grid gap-6 md:grid-cols-2">
      <p className="text-sm text-ink-muted md:col-span-2">
        Fields marked <span className="text-gold-deep">*</span> are required.
      </p>
      <Input id="corp-name" name="name" label="Full name" required autoComplete="name" maxLength={100} error={err.name} />
      <Input id="corp-title" name="jobTitle" label="Job title" required autoComplete="organization-title" maxLength={100} error={err.jobTitle} />
      <Input id="corp-org" name="organisation" label="Organisation" required autoComplete="organization" maxLength={150} error={err.organisation} />
      <Input id="corp-email" name="email" type="email" label="Work email" required autoComplete="email" maxLength={200} error={err.email} />
      <Input id="corp-phone" name="phone" type="tel" label="Phone / WhatsApp" optional autoComplete="tel" maxLength={30} error={err.phone} />
      <Select id="corp-size" name="teamSize" label="Number of participants" required options={teamSizeOptions} error={err.teamSize} />

      <fieldset className="md:col-span-2">
        <legend className="text-sm font-semibold text-ink">Training areas of interest</legend>
        <p className="mt-1 text-sm text-ink-muted">Select all that apply.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {trainingAreaOptions.map((o) => (
            <Checkbox key={o.value} id={`corp-area-${o.value}`} name="areas" value={o.value} label={o.label} />
          ))}
        </div>
        {err.areas && <p className="mt-2 text-sm font-medium text-error">{err.areas}</p>}
      </fieldset>

      <Select id="corp-format" name="format" label="Preferred format" optional options={formatOptions} error={err.format} />
      <Select id="corp-timeline" name="timeline" label="Timeline" optional options={timelineOptions} error={err.timeline} />
      <div className="md:col-span-2">
        <Textarea
          id="corp-message"
          name="message"
          label="What would you like your team to achieve?"
          required
          maxLength={3000}
          placeholder="Share the challenges you'd like to address and anything else we should know."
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
          {submitting ? "Sending…" : "Send enquiry"}
        </Button>
        <SubmitMessage state={state} />
      </div>
    </form>
  );
}
