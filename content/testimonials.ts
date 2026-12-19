/**
 * Testimonials: REAL, CONSENTED ONLY.
 *
 * Add an entry only when the person has given written permission to publish their words
 * and name. Sections that show testimonials hide themselves while this list is empty.
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Final-year student, University of …" (optional) */
  role?: string;
  /** Programme slug, if the testimonial relates to one. */
  programme?: string;
  /** ISO date the permission was given, e.g. "2027-02-14". */
  consentDate: string;
  /** Must be true. Entries without confirmed consent are never shown. */
  consentConfirmed: true;
};

export const testimonials: Testimonial[] = [];

export const publishedTestimonials = testimonials.filter((t) => t.consentConfirmed === true);
