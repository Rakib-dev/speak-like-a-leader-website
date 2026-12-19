import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { NewsletterSignup } from "@/components/sections/home";
import { ResourceCard } from "@/components/resources/ResourceCard";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Accent } from "@/components/ui/Typography";
import { resources } from "@/content/resources";

export const metadata: Metadata = pageMetadata({
  title: "Free Resources",
  description: "Free, practical guides on public speaking, leadership communication, feedback and interview preparation.",
  path: "/resources",
});

export default function ResourcesPage() {
  const items = [...resources].sort((a, b) => b.published.localeCompare(a.published));
  return (
    <>
      <PageHero
        eyebrow="Free resources"
        title={
          <>
            Practical guides you can <Accent>use today.</Accent>
          </>
        }
        intro="Short, practical reads on speaking with confidence, leading through communication and starting your career well."
        crumbs={[{ label: "Resources" }]}
      />
      <Section tone="white">
        <Container>
          <h2 className="sr-only">All resources</h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((r, i) => (
              <Reveal key={r.slug} delay={(i % 3) * 100}>
                <ResourceCard resource={r} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
      <NewsletterSignup />
    </>
  );
}
