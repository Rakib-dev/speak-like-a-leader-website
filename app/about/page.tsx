import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { founderSchema, JsonLd } from "@/lib/structured-data";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accent, Eyebrow, Heading } from "@/components/ui/Typography";
import { Methodology } from "@/components/sections/home";
import { site } from "@/content/site";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description: `Why ${site.name} exists, what we believe and how we teach. Founded by ${site.founder.name}.`,
  path: "/about",
});

const values = [
  { title: "Clarity", body: "We make complex ideas simple, in what we teach and in how we teach it." },
  { title: "Credibility", body: "We teach approaches grounded in research and tested in practice, and we never overstate results." },
  { title: "Practice over theory", body: "Skills are built by doing. Every session gives learners time to practise and refine." },
  { title: "Respect for every learner", body: "Everyone starts somewhere. Feedback is honest, specific and always respectful." },
  { title: "International standards", body: "We hold our programmes to the standard expected of professional development anywhere in the world." },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={founderSchema()} />
      <PageHero
        eyebrow="About us"
        title={
          <>
            Building leaders, <Accent>one conversation at a time.</Accent>
          </>
        }
        intro={`${site.name} develops confident communicators, effective leaders and workplace-ready professionals through practical, research-informed learning experiences.`}
        crumbs={[{ label: "About" }]}
      />

      {/* Why we exist */}
      <Section tone="ivory">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            <Eyebrow>Why we exist</Eyebrow>
            <Heading className="mt-6">Capable people are too often held back by how they communicate.</Heading>
          </Reveal>
          <Reveal delay={120} className="grid gap-6 text-lead text-ink-muted lg:col-span-6 lg:col-start-7 lg:pt-12">
            <p>
              Ideas go unheard because they are not structured clearly. Strong candidates struggle to present
              themselves in interviews. New managers are promoted for their expertise, then find that leading
              people asks for a different set of skills.
            </p>
            <p>
              {site.name} exists to close that gap with practical learning that helps people think clearly, speak
              confidently and lead effectively.
            </p>
          </Reveal>
        </Container>
      </Section>

      {/* Mission */}
      <Section tone="navy">
        <Container narrow className="text-center">
          <Eyebrow className="justify-center">Our mission</Eyebrow>
          <p className="mt-8 font-display text-h2 font-bold text-balance">
            To develop confident communicators, effective leaders and workplace-ready professionals through
            practical, <Accent>research-informed</Accent> learning experiences.
          </p>
        </Container>
      </Section>

      {/* Values */}
      <Section tone="white">
        <Container>
          <SectionHeader eyebrow="What we value" title="The principles behind every programme." layout="split" />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal as="li" key={v.title} delay={(i % 3) * 100} className="bg-white p-8 md:p-10">
                <span className="font-display text-sm font-bold text-gold-deep tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-3 text-ink-muted">{v.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Founder */}
      <Section tone="ivory" id="founder">
        <Container className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:col-span-5 lg:max-w-none">
            <ImagePlaceholder label="Founder portrait" ratio="4/5" tone="navy" />
          </Reveal>
          <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
            <Eyebrow>The founder</Eyebrow>
            <Heading className="mt-6">{site.founder.name}</Heading>
            <p className="mt-2 font-display text-lg font-semibold text-gold-deep">Founder, {site.name}</p>
            {/*
              FOUNDER BIOGRAPHY: replace these paragraphs with the founder's approved biography.
              Add background, qualifications and experience only as confirmed by the founder.
            */}
            <div className="mt-8 grid gap-5 text-lead text-ink-muted">
              <p>
                {site.founder.name} founded {site.name} to help students, professionals and organisations
                communicate with clarity and lead with confidence.
              </p>
              <p>
                The platform brings together research-informed frameworks, structured practice and honest feedback,
                so that learning turns into lasting change in how people speak, lead and work.
              </p>
            </div>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button href="/programmes" arrow>
                Explore programmes
              </Button>
              <Button href="/contact" variant="outline">
                Get in touch
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      <Methodology />

      <CTABand
        eyebrow="Next step"
        title="Find the programme that fits where you are now."
        actions={
          <>
            <Button href="/programmes" variant="gold" size="lg" arrow>
              Explore programmes
            </Button>
            <Button href="/contact" variant="outline-light" size="lg">
              Contact us
            </Button>
          </>
        }
      />
    </>
  );
}
