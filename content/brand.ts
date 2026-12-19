/**
 * Brand messaging shared across pages (home, about, corporate).
 * Draft copy from the approved Stage 2 outline; edit freely.
 */

export const philosophy = [
  {
    number: "01",
    title: "Think Clearly",
    body: "Clear communication starts before you speak. Learn to structure your ideas so your message is simple, logical and easy to follow.",
  },
  {
    number: "02",
    title: "Speak Confidently",
    body: "Use your voice, presence and delivery to earn attention and trust, whether you are speaking to one person or a full room.",
  },
  {
    number: "03",
    title: "Lead Effectively",
    body: "Communicate in ways that align people, influence decisions and move others to act. That is where leadership becomes visible.",
  },
] as const;

export type AreaIcon = "mic" | "target" | "lightbulb" | "messages" | "presentation" | "briefcase";

export const developmentAreas: { title: string; body: string; icon: AreaIcon }[] = [
  { title: "Public Speaking", body: "Speak with structure, clarity and calm confidence in front of any audience.", icon: "mic" },
  { title: "Executive Presence", body: "Project credibility through how you speak, listen and carry yourself.", icon: "target" },
  { title: "Structured Thinking", body: "Organise ideas quickly so your message lands the first time.", icon: "lightbulb" },
  { title: "Workplace Communication", body: "Communicate effectively in meetings, emails, feedback and everyday collaboration.", icon: "messages" },
  { title: "Presentation Skills", body: "Design and deliver presentations that inform, persuade and are remembered.", icon: "presentation" },
  { title: "Career & Interview Readiness", body: "Present yourself professionally in applications, interviews and networking.", icon: "briefcase" },
];

export const methodology = [
  { number: "01", title: "Learn", body: "Concepts and frameworks grounded in research on communication and leadership." },
  { number: "02", title: "Practise", body: "Structured speaking exercises that turn concepts into skills." },
  { number: "03", title: "Feedback", body: "Specific, actionable feedback on what to keep and what to change." },
  { number: "04", title: "Apply", body: "Transfer each skill to real situations at university, at work and beyond." },
] as const;
