import Link from "next/link";
import { Checkbox, FormStatus } from "@/components/ui/Form";
import type { SubmitState } from "@/lib/useFormSubmit";

/** Hidden field that people never see but spam bots tend to fill in. */
export function Honeypot() {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Company website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function ConsentField({ error }: { error?: string }) {
  return (
    <Checkbox
      name="consent"
      value="yes"
      required
      error={error}
      label={
        <>
          I agree that Speak Like a Leader may use these details to respond to my enquiry, as described in the{" "}
          <Link href="/privacy-policy" className="font-medium text-navy underline decoration-gold underline-offset-4">
            Privacy Policy
          </Link>
          .
        </>
      }
    />
  );
}

export function SubmitMessage({ state }: { state: SubmitState }) {
  return (
    <div aria-live="polite">
      {(state.status === "success" || state.status === "error") && (
        <FormStatus status={state.status}>{state.message}</FormStatus>
      )}
    </div>
  );
}
