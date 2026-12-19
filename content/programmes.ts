/**
 * The four core programmes.
 *
 * DRAFT CONTENT: objectives, outcomes and modules come from the approved Stage 2 outline
 * and must be confirmed by the founder. Practical facts (format, duration, group size)
 * stay `null` until confirmed; `null` facts are hidden on the site.
 */

export type ProgrammeIcon = "mic" | "users" | "briefcase" | "building";

export type Programme = {
  slug: string;
  title: string;
  /** One-line promise shown under the title. */
  promise: string;
  /** Short description for cards and meta descriptions (≤ 160 characters). */
  summary: string;
  icon: ProgrammeIcon;
  /** Short audience tags for cards. */
  audienceTags: string[];
  /** Three headline outcomes for cards. */
  highlights: [string, string, string];
  overview: string[];
  whoFor: string[];
  objectives: string[];
  outcomes: string[];
  modules: { title: string; description?: string }[];
  facts: {
    format: string | null;
    duration: string | null;
    groupSize: string | null;
    level: string | null;
  };
  faqs: { question: string; answer: string }[];
  /** Organisational programmes route enquiries to the corporate form. */
  enquiryType: "individual" | "corporate";
};

export const programmes: Programme[] = [
  {
    slug: "speak-with-confidence",
    title: "Speak with Confidence",
    promise: "Overcome hesitation and speak with clarity in any room.",
    summary:
      "A practical public speaking programme for students and early-career professionals who want to speak with clarity, structure and calm confidence.",
    icon: "mic",
    audienceTags: ["University students", "Early-career", "Anxious speakers"],
    highlights: [
      "Deliver a structured 3–5 minute talk",
      "Manage nerves with practical techniques",
      "Answer questions calmly and clearly",
    ],
    overview: [
      "Confidence in speaking is a skill, not a personality trait. This programme gives you a reliable structure for what to say and a set of practical techniques for how to say it.",
      "Through guided practice and specific feedback, you build the habits that let you speak clearly in class, at interviews, in meetings and on stage.",
    ],
    whoFor: [
      "University students presenting in class, competitions or societies",
      "Early-career professionals speaking up in meetings for the first time",
      "Anyone who feels anxious or hesitant when speaking in front of others",
    ],
    objectives: [
      "Understand and manage speaking anxiety",
      "Structure a talk with a clear opening, body and close",
      "Use voice, pace and pauses deliberately",
      "Use body language and eye contact with intent",
    ],
    outcomes: [
      "Deliver a structured 3–5 minute talk with confidence",
      "Answer questions calmly and concisely",
      "Give and receive constructive feedback",
    ],
    modules: [
      { title: "Foundations of confident speaking" },
      { title: "Structuring your message" },
      { title: "Voice and delivery" },
      { title: "Presence and body language" },
      { title: "Handling questions" },
      { title: "Final showcase talk" },
    ],
    facts: { format: null, duration: null, groupSize: null, level: "Foundation" },
    faqs: [],
    enquiryType: "individual",
  },
  {
    slug: "communicate-to-lead",
    title: "Communicate to Lead",
    promise: "Communication that aligns teams and influences decisions.",
    summary:
      "Leadership communication for aspiring leaders and new managers: set direction, run better meetings, give feedback and influence with clarity.",
    icon: "users",
    audienceTags: ["Aspiring leaders", "New managers", "Team leads"],
    highlights: [
      "Communicate vision and priorities clearly",
      "Handle feedback and difficult conversations",
      "Influence stakeholders with confidence",
    ],
    overview: [
      "Stepping into leadership changes what communication asks of you. You are no longer only sharing information. You are setting direction, building trust and helping others act.",
      "This programme equips you with practical frameworks for the conversations leaders have every week, and the practice to use them with confidence.",
    ],
    whoFor: [
      "Aspiring leaders preparing for their first leadership role",
      "New managers and team leads",
      "Young professionals taking on more responsibility and visibility",
    ],
    objectives: [
      "Communicate vision and priorities clearly",
      "Run focused, effective meetings",
      "Give feedback and handle difficult conversations",
      "Influence and persuade stakeholders",
    ],
    outcomes: [
      "A personal leadership communication plan",
      "Frameworks for feedback and difficult conversations",
      "More concise, persuasive updates and presentations",
    ],
    modules: [
      { title: "Leadership communication foundations" },
      { title: "Clarity and structured thinking" },
      { title: "Feedback and difficult conversations" },
      { title: "Influence and persuasion" },
      { title: "Leading meetings" },
      { title: "Executive presence" },
    ],
    facts: { format: null, duration: null, groupSize: null, level: "Intermediate" },
    faqs: [],
    enquiryType: "individual",
  },
  {
    slug: "career-ready-professional",
    title: "Career Ready Professional",
    promise: "Bridge the gap between education and the workplace.",
    summary:
      "Workplace-ready communication for final-year students and graduates: professional writing, interviews, networking and workplace etiquette.",
    icon: "briefcase",
    audienceTags: ["Final-year students", "Graduates", "Job seekers"],
    highlights: [
      "Communicate professionally at work",
      "Approach interviews with structure",
      "Present yourself with clarity",
    ],
    overview: [
      "The move from university to work brings new expectations: how you write, how you speak in meetings, how you introduce yourself and how you work with others.",
      "This programme prepares you for those expectations with practical skills you can use in applications, interviews and your first months at work.",
    ],
    whoFor: [
      "Final-year university students",
      "Recent graduates and job seekers",
      "Early-career professionals in their first roles",
    ],
    objectives: [
      "Communicate professionally by email, in meetings and in presentations",
      "Prepare for interviews with clear, structured answers",
      "Build a professional introduction and personal brand",
      "Understand professional etiquette and teamwork",
    ],
    outcomes: [
      "A stronger, more structured interview approach",
      "A polished professional introduction",
      "Confidence in everyday workplace communication",
    ],
    modules: [
      { title: "Professional mindset" },
      { title: "Workplace communication" },
      { title: "Writing professionally" },
      { title: "Interviews" },
      { title: "Networking and personal brand" },
      { title: "Teamwork and etiquette" },
    ],
    facts: { format: null, duration: null, groupSize: null, level: "Foundation" },
    faqs: [],
    enquiryType: "individual",
  },
  {
    slug: "corporate-learning-solutions",
    title: "Corporate Learning Solutions",
    promise: "Tailored communication and leadership development for organisations.",
    summary:
      "Customised communication and leadership training for organisations, designed around your goals and delivered as workshops or multi-session programmes.",
    icon: "building",
    audienceTags: ["Organisations", "HR & L&D teams", "Managers"],
    highlights: [
      "Designed around your organisation's goals",
      "Practical tools teams use immediately",
      "Recommendations after every programme",
    ],
    overview: [
      "Every organisation's communication challenges are different. Corporate Learning Solutions starts by understanding yours, then designs a programme around the people, situations and goals that matter to you.",
      "Sessions are practical and interactive, so participants leave with tools they can apply the next working day.",
    ],
    whoFor: [
      "Organisations developing communication and leadership capability",
      "HR and Learning & Development teams",
      "Managers developing their teams",
    ],
    objectives: [
      "Diagnose your team's communication needs",
      "Design customised, practical workshops",
      "Build skills through structured practice",
      "Support the transfer of learning back to the job",
    ],
    outcomes: [
      "A programme aligned to your organisation's goals",
      "Practical tools teams use immediately",
      "Post-programme observations and recommendations",
    ],
    modules: [
      { title: "Workshops", description: "Focused half-day or full-day sessions on a specific skill." },
      { title: "Multi-session programmes", description: "Skills built progressively over several weeks." },
      { title: "Leadership cohorts", description: "Development for groups of current or emerging leaders." },
      { title: "Talks", description: "Sessions for conferences, events and team gatherings." },
    ],
    facts: { format: null, duration: null, groupSize: null, level: null },
    faqs: [],
    enquiryType: "corporate",
  },
];

export function getProgramme(slug: string) {
  return programmes.find((p) => p.slug === slug);
}

export const programmeHref = (slug: string) => `/programmes/${slug}`;
