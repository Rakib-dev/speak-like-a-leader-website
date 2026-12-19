import type { z } from "zod";
import { site } from "@/content/site";
import { fieldErrors } from "@/lib/validation";
import type { DeliveryResult } from "./email";
import { clientIp, looksLikeBot, rateLimited } from "./spam";

/*
 * The steps every form submission goes through, in order:
 *   read JSON → rate limit → validate → spam check → deliver → reply.
 * Replies use the shape the forms expect: { message, errors? }.
 */

const directContact = site.contact.email ? ` You can also email us at ${site.contact.email}.` : "";

const json = (status: number, body: { message: string; errors?: Record<string, string> }) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function handleForm<S extends z.ZodType<{ website?: string; elapsedMs?: number }>>(
  request: Request,
  opts: {
    schema: S;
    name: string;
    successMessage: string;
    deliver: (data: z.infer<S>) => Promise<DeliveryResult>;
  },
): Promise<Response> {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json(400, { message: "We couldn't read that submission. Please try again." });
  }

  if (rateLimited(`${opts.name}:${clientIp(request)}`)) {
    return json(429, {
      message: "You've sent several messages in a short time. Please wait a few minutes and try again.",
    });
  }

  const parsed = opts.schema.safeParse(raw);
  if (!parsed.success) {
    return json(422, { message: "Please check the highlighted fields.", errors: fieldErrors(parsed.error) });
  }

  // Suspected bots get an ordinary success reply, so they learn nothing, but nothing is sent.
  if (looksLikeBot(parsed.data)) {
    console.warn(`[${opts.name}] Submission ignored by spam protection.`);
    return json(200, { message: opts.successMessage });
  }

  const result = await opts.deliver(parsed.data);
  if (result.ok) return json(200, { message: opts.successMessage });

  if (result.reason === "not-configured") {
    if (process.env.NODE_ENV !== "production") {
      // Local development only: show what would have been sent, so the form can be tested.
      console.info(`[${opts.name}] Not sent (email isn't configured). Submission:`, parsed.data);
      return json(200, { message: `${opts.successMessage} (Development mode: nothing was actually sent.)` });
    }
    console.error(`[${opts.name}] Form received but email isn't configured. See .env.example.`);
    return json(503, {
      message: `Sorry, this form isn't accepting messages just yet. Please try again soon.${directContact}`,
    });
  }

  return json(502, {
    message: `Sorry, we couldn't send your message just now. Please try again in a few minutes.${directContact}`,
  });
}
