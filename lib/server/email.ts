/*
 * Sends enquiry emails to the site owner through Resend (https://resend.com).
 * All settings come from environment variables, set in Vercel's dashboard, never in the code:
 *   RESEND_API_KEY     secret API key from Resend
 *   CONTACT_TO_EMAIL   the inbox that receives enquiries
 *   CONTACT_FROM_EMAIL the sender, e.g. "Speak Like a Leader <hello@yourdomain.com>"
 *                      (must use a domain verified in Resend)
 * RESEND_API_URL exists only so the code can be tested against a local stand-in server.
 */

export type DeliveryResult = { ok: true } | { ok: false; reason: "not-configured" | "failed" };

export type EmailRow = { label: string; value: string | undefined };

export function emailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);
}

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Builds a simple, readable email: a table of fields, then the message. */
function render(title: string, rows: EmailRow[], message?: string) {
  const filled = rows.filter((r) => r.value && r.value.trim() !== "");
  const text = [
    title,
    "",
    ...filled.map((r) => `${r.label}: ${r.value}`),
    ...(message ? ["", "Message:", message] : []),
  ].join("\n");
  const html = `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#152B36;line-height:1.5">
<h2 style="margin:0 0 16px">${escapeHtml(title)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${filled
    .map(
      (r) =>
        `<tr><td style="color:#4A5A62;vertical-align:top;white-space:nowrap">${escapeHtml(r.label)}</td><td><strong>${escapeHtml(r.value!)}</strong></td></tr>`,
    )
    .join("")}</table>${
    message
      ? `<h3 style="margin:24px 0 8px">Message</h3><p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>`
      : ""
  }
<p style="margin-top:32px;font-size:12px;color:#4A5A62">Sent from the Speak Like a Leader website. Reply to this email to answer the sender directly.</p>
</body></html>`;
  return { text, html };
}

export async function sendOwnerEmail(opts: {
  subject: string;
  title: string;
  rows: EmailRow[];
  message?: string;
  replyTo?: string;
}): Promise<DeliveryResult> {
  if (!emailConfigured()) return { ok: false, reason: "not-configured" };
  const { text, html } = render(opts.title, opts.rows, opts.message);
  const base = process.env.RESEND_API_URL ?? "https://api.resend.com";
  try {
    const res = await fetch(`${base}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL,
        to: process.env.CONTACT_TO_EMAIL!.split(",").map((s) => s.trim()),
        subject: opts.subject.replace(/[\r\n]+/g, " "),
        text,
        html,
        ...(opts.replyTo ? { reply_to: opts.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      // Log the provider's reason for the site owner (visible in Vercel's logs), never to the visitor.
      console.error("[email] Resend rejected the email:", res.status, (await res.text()).slice(0, 500));
      return { ok: false, reason: "failed" };
    }
    return { ok: true };
  } catch (err) {
    console.error("[email] Could not reach Resend:", err);
    return { ok: false, reason: "failed" };
  }
}
