import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Heading, Lead } from "@/components/ui/Typography";
import { getProgramme } from "@/content/programmes";
import { site } from "@/content/site";
import { publishedTestimonials } from "@/content/testimonials";

export const metadata: Metadata = pageMetadata({
  title: "Testimonials",
  description: `What learners say about ${site.name}. Every testimonial is shared with the learner's permission.`,
  path: "/testimonials",
  noindex: publishedTestimonials.length === 0,
});

export default function TestimonialsPage() {
  const items = publishedTestimonials;
  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="Learner voices"
        intro="Every testimonial on this page is shared with the learner's permission, in their own words."
        crumbs={[{ label: "Testimonials" }]}
      />
      <Section tone="ivory">
        <Container>
          {items.length > 0 ? (
            <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6 [&>*]:break-inside-avoid">
              {items.map((t) => {
                const programme = t.programme ? getProgramme(t.programme) : undefined;
                return (
                  <Card as="figure" key={t.name + t.consentDate}>
                    <Quote aria-hidden className="size-7 text-gold" strokeWidth={1.25} />
                    <blockquote className="mt-5 text-lg leading-relaxed">“{t.quote}”</blockquote>
                    <figcaption className="mt-8 border-t border-line pt-5">
                      <p className="font-display font-bold">{t.name}</p>
                      {t.role && <p className="text-sm text-ink-muted">{t.role}</p>}
                      {programme && <p className="mt-1 text-sm text-gold-deep">{programme.title}</p>}
                    </figcaption>
                  </Card>
                );
              })}
            </div>
          ) : (
            <Card className="mx-auto max-w-2xl py-14 text-center md:py-16">
              <Quote aria-hidden className="mx-auto size-9 text-gold" strokeWidth={1.25} />
              <Heading as="h2" size="h3" className="mt-6">
                Learner stories will appear here soon.
              </Heading>
              <Lead className="mx-auto mt-4 max-w-md">
                We only publish testimonials that learners have agreed to share. In the meantime, explore our
                programmes or get in touch with any questions.
              </Lead>
              <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
                <Button href="/programmes" arrow>
                  Explore programmes
                </Button>
                <Button href="/contact" variant="outline">
                  Contact us
                </Button>
              </div>
            </Card>
          )}
        </Container>
      </Section>
    </>
  );
}
