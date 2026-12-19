import { handleForm } from "@/lib/server/handle-form";
import { addSubscriber } from "@/lib/server/newsletter";
import { subscribeSchema } from "@/lib/validation";

/** Receives newsletter sign-ups and passes them to the newsletter service. */
export async function POST(request: Request) {
  return handleForm(request, {
    schema: subscribeSchema,
    name: "subscribe",
    successMessage: "Thank you for subscribing. If a confirmation email arrives, please click the link inside to finish.",
    deliver: (d) => addSubscriber(d.email),
  });
}
