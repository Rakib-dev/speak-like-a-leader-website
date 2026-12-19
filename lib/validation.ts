import { z } from "zod";
import {
  formatOptions,
  interestOptions,
  roleOptions,
  teamSizeOptions,
  timelineOptions,
  trainingAreaOptions,
} from "@/content/forms";

/*
 * Server-side rules for every form. The server never trusts the browser:
 * even if someone bypasses the form, data that doesn't match these rules is rejected.
 * Messages are written for visitors, because they are shown next to the field.
 */

const values = <T extends ReadonlyArray<{ value: string }>>(opts: T) =>
  opts.map((o) => o.value) as [T[number]["value"], ...T[number]["value"][]];

const text = (label: string, max: number) =>
  z
    .string({ error: `Please enter your ${label}.` })
    .trim()
    .min(1, `Please enter your ${label}.`)
    .max(max, `Please keep your ${label} under ${max} characters.`);

const email = z
  .string({ error: "Please enter your email address." })
  .trim()
  .toLowerCase()
  .pipe(z.email("Please enter a valid email address.").max(200));

const phone = z
  .string()
  .trim()
  .max(30, "Please enter a shorter phone number.")
  .regex(/^[+()\d\s-]*$/, "Please use only numbers, spaces and + ( ) -.")
  .optional()
  .or(z.literal(""));

const consent = z.literal("yes", { error: "Please confirm you agree so we can reply to you." });

const choice = <T extends [string, ...string[]]>(opts: T, message: string) => z.enum(opts, { error: message });

/** Fields added by every form for spam protection; checked separately in lib/server/spam.ts. */
const spamFields = {
  website: z.string().optional(),
  elapsedMs: z.coerce.number().optional(),
};

export const contactSchema = z.object({
  name: text("name", 100),
  email,
  phone,
  role: choice(values(roleOptions), "Please tell us which best describes you."),
  interest: choice(values(interestOptions), "Please choose what you're interested in."),
  message: text("message", 3000),
  consent,
  ...spamFields,
});

export const corporateSchema = z.object({
  name: text("name", 100),
  jobTitle: text("job title", 100),
  organisation: text("organisation's name", 150),
  email,
  phone,
  teamSize: choice(values(teamSizeOptions), "Please choose the number of participants."),
  areas: z
    .union([z.string(), z.array(z.string())])
    .optional()
    .transform((v) => (v === undefined ? [] : Array.isArray(v) ? v : [v]))
    .pipe(z.array(choice(values(trainingAreaOptions), "Please choose from the listed training areas."))),
  format: choice(values(formatOptions), "Please choose a format.").optional().or(z.literal("")),
  timeline: choice(values(timelineOptions), "Please choose a timeline.").optional().or(z.literal("")),
  message: text("message", 3000),
  consent,
  ...spamFields,
});

export const subscribeSchema = z.object({
  email,
  ...spamFields,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CorporateInput = z.infer<typeof corporateSchema>;

/** Turns validation problems into { field: "message" } for the form to show next to each field. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}
