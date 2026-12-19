import { formatOptions, teamSizeOptions, timelineOptions, trainingAreaOptions } from "@/content/forms";
import { handleForm } from "@/lib/server/handle-form";
import { sendOwnerEmail } from "@/lib/server/email";
import { labelOf } from "@/lib/server/labels";
import { corporateSchema } from "@/lib/validation";

/** Receives the corporate training enquiry form and emails it to the site owner. */
export async function POST(request: Request) {
  return handleForm(request, {
    schema: corporateSchema,
    name: "corporate",
    successMessage: "Thank you. Your enquiry has been received and we will be in touch by email to arrange a conversation.",
    deliver: (d) =>
      sendOwnerEmail({
        subject: `Corporate enquiry: ${d.organisation} (${d.name})`,
        title: "New corporate training enquiry",
        rows: [
          { label: "Name", value: d.name },
          { label: "Job title", value: d.jobTitle },
          { label: "Organisation", value: d.organisation },
          { label: "Email", value: d.email },
          { label: "Phone / WhatsApp", value: d.phone },
          { label: "Participants", value: labelOf(teamSizeOptions, d.teamSize) },
          { label: "Areas", value: d.areas.map((a) => labelOf(trainingAreaOptions, a)).join(", ") },
          { label: "Format", value: labelOf(formatOptions, d.format || undefined) },
          { label: "Timeline", value: labelOf(timelineOptions, d.timeline || undefined) },
        ],
        message: d.message,
        replyTo: d.email,
      }),
  });
}
