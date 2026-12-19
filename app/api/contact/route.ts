import { interestOptions, roleOptions } from "@/content/forms";
import { handleForm } from "@/lib/server/handle-form";
import { sendOwnerEmail } from "@/lib/server/email";
import { labelOf } from "@/lib/server/labels";
import { contactSchema } from "@/lib/validation";

/** Receives the contact form and programme enquiry forms, and emails them to the site owner. */
export async function POST(request: Request) {
  return handleForm(request, {
    schema: contactSchema,
    name: "contact",
    successMessage: "Thank you. Your message has been sent and we will reply by email.",
    deliver: (d) => {
      const interest = labelOf(interestOptions, d.interest);
      return sendOwnerEmail({
        subject: `New enquiry: ${interest} from ${d.name}`,
        title: "New website enquiry",
        rows: [
          { label: "Name", value: d.name },
          { label: "Email", value: d.email },
          { label: "Phone / WhatsApp", value: d.phone },
          { label: "Describes themselves as", value: labelOf(roleOptions, d.role) },
          { label: "Interested in", value: interest },
        ],
        message: d.message,
        replyTo: d.email,
      });
    },
  });
}
