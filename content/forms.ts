import { programmes } from "./programmes";

/** Options shared by the forms and by the server-side validation (Stage 7). */
export const roleOptions = [
  { value: "student", label: "Student" },
  { value: "professional", label: "Professional" },
  { value: "manager", label: "Manager or team leader" },
  { value: "organisation", label: "Representing an organisation" },
  { value: "other", label: "Other" },
] as const;

export const interestOptions = [
  ...programmes.map((p) => ({ value: p.slug, label: p.title })),
  { value: "general", label: "General question" },
] as const;

export const teamSizeOptions = [
  { value: "1-10", label: "1–10 people" },
  { value: "11-25", label: "11–25 people" },
  { value: "26-50", label: "26–50 people" },
  { value: "51-100", label: "51–100 people" },
  { value: "100+", label: "More than 100 people" },
] as const;

export const trainingAreaOptions = [
  { value: "public-speaking", label: "Public speaking & presentations" },
  { value: "leadership-communication", label: "Leadership communication" },
  { value: "feedback-conversations", label: "Feedback & difficult conversations" },
  { value: "meetings", label: "Effective meetings" },
  { value: "executive-presence", label: "Executive presence" },
  { value: "workplace-readiness", label: "Workplace readiness for new joiners" },
] as const;

export const formatOptions = [
  { value: "in-person", label: "In person" },
  { value: "online", label: "Online" },
  { value: "hybrid", label: "Hybrid" },
  { value: "unsure", label: "Not sure yet" },
] as const;

export const timelineOptions = [
  { value: "within-1-month", label: "Within a month" },
  { value: "1-3-months", label: "In 1–3 months" },
  { value: "3-6-months", label: "In 3–6 months" },
  { value: "exploring", label: "Just exploring" },
] as const;
