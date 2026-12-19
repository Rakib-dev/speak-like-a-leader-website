import { emailConfigured, sendOwnerEmail, type DeliveryResult } from "./email";

/*
 * Adds newsletter subscribers. Two options, chosen automatically by which settings exist:
 *  1. MailerLite (free plan available): set MAILERLITE_API_KEY and, optionally, MAILERLITE_GROUP_ID.
 *     Turn on "double opt-in" in MailerLite so every subscriber confirms by email.
 *  2. No newsletter service yet: if email (Resend) is set up, each sign-up is emailed to you
 *     so you can add it to your list by hand later.
 * MAILERLITE_API_URL exists only for testing against a local stand-in server.
 */

export async function addSubscriber(email: string): Promise<DeliveryResult> {
  const key = process.env.MAILERLITE_API_KEY;
  if (key) {
    const base = process.env.MAILERLITE_API_URL ?? "https://connect.mailerlite.com";
    const group = process.env.MAILERLITE_GROUP_ID;
    try {
      const res = await fetch(`${base}/api/subscribers`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, ...(group ? { groups: [group] } : {}) }),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) {
        console.error("[newsletter] MailerLite rejected the sign-up:", res.status, (await res.text()).slice(0, 500));
        return { ok: false, reason: "failed" };
      }
      return { ok: true };
    } catch (err) {
      console.error("[newsletter] Could not reach MailerLite:", err);
      return { ok: false, reason: "failed" };
    }
  }

  if (emailConfigured()) {
    return sendOwnerEmail({
      subject: "New newsletter sign-up",
      title: "Someone joined the newsletter",
      rows: [{ label: "Email", value: email }],
      replyTo: email,
    });
  }

  return { ok: false, reason: "not-configured" };
}
