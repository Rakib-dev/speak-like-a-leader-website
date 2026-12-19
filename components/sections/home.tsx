import Link from "next/link";
import { ArrowRight, MessageCircle, Quote } from "lucide-react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { ProgrammeCard } from "@/components/programme/ProgrammeCard";
import { ResourceCard } from "@/components/resources/ResourceCard";
import { Button } from "@/components/ui/Button";
import { Card, IconMark } from "@/components/ui/Card";
import { icons } from "@/components/ui/icons";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accent, Eyebrow, Heading, Lead } from "@/components/ui/Typography";
import { developmentAreas, methodology, philosophy } from "@/content/brand";
import { programmes } from "@/content/programmes";
import { latestResources } from "@/content/resources";
import { site } from "@/content/site";
import { publishedTestimonials } from "@/content/testimonials";
import { whatsappHref } from "@/lib/contact";

/* ------------------------------------------------------------------ */
/* 2. Hero                                                             */
/* ------------------------------------------------------------------ */
export function Hero() {
  return (
    <Section tone="navy" space="none" className="overflow-hidden" aria-labelledby="hero-heading">
      {/* Decorative light and editorial grid lines */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_85%_20%,rgb(184_149_98/0.16),transparent_70%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden lg:block">
        <div className="mx-auto grid h-full max-w-site grid-cols-12 px-10">
          <div className="col-start-8 border-l border-line-dark" />
        </div>
      </div>

      <Container className="relative grid gap-14 pt-16 pb-20 md:pt-24 lg:grid-cols-12 lg:gap-10 lg:pt-28 lg:pb-32">
        <div className="lg:col-span-7">
          <Eyebrow>Leadership communication & professional development</Eyebrow>
          <Heading as="h1" size="display" className="mt-7 text-[clamp(2.5rem,1.4rem+3.2vw,4.25rem)]">
            <span id="hero-heading">
              Think Clearly.
              <br />
              Speak Confidently.
              <br />
              <Accent>Lead Effectively.</Accent>
            </span>
          </Heading>
          <Lead className="mt-8 max-w-xl">
            Practical, research-informed learning that helps students, professionals and organisations
            communicate with clarity and lead with confidence.
          </Lead>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/programmes" variant="gold" size="lg" arrow>
              Explore programmes
            </Button>
            <Button href="/corporate-training" variant="outline-light" size="lg">
              Corporate training
            </Button>
          </div>
          <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-line-dark pt-6 text-sm">
            {[
              ["For", "Students"],
              ["For", "Professionals"],
              ["For", "Organisations"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="sr-only">{k}</dt>
                <dd className="font-display font-semibold text-ivory">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:col-start-8 lg:max-w-none lg:pl-10">
          <ImagePlaceholder label="Founder portrait" ratio="4/5" tone="teal" className="shadow-lift" />
          <div className="absolute -bottom-6 left-4 rounded-card border border-line bg-ivory px-5 py-4 text-navy shadow-lift sm:left-0 lg:-left-2">
            <p className="font-display font-bold">{site.founder.name}</p>
            <p className="text-sm text-ink-muted">Founder, {site.name}</p>
          </div>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Brand introduction                                               */
/* ------------------------------------------------------------------ */
export function BrandIntro() {
  return (
    <Section tone="ivory" aria-labelledby="intro-heading">
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-7">
          <Eyebrow>About the platform</Eyebrow>
          <h2 id="intro-heading" className="mt-6 font-display text-h1 font-extrabold">
            Leadership is expressed through <Accent>communication.</Accent>
          </h2>
        </Reveal>
        <Reveal delay={120} className="flex flex-col gap-6 lg:col-span-4 lg:col-start-9 lg:pt-14">
          <p className="text-lead text-ink-muted">
            {site.name} is a professional development platform founded by {site.founder.name} to build
            confident communicators, effective leaders and workplace-ready professionals.
          </p>
          <p className="text-ink-muted">
            Every programme combines clear frameworks, structured practice and honest feedback, so what you learn
            becomes what you do.
          </p>
          <Button href="/about" variant="link" arrow className="self-start text-navy">
            Our story and approach
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Philosophy                                                       */
/* ------------------------------------------------------------------ */
export function Philosophy() {
  return (
    <Section tone="white" aria-labelledby="philosophy-heading">
      <Container>
        <SectionHeader
          eyebrow="Our philosophy"
          title={<span id="philosophy-heading">Three principles, practised deeply.</span>}
          intro="Everything we teach builds on three connected abilities. Each one strengthens the next."
          layout="split"
        />
        <ol className="mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          {philosophy.map((p, i) => (
            <Reveal as="li" key={p.number} delay={i * 120} className="border-t-2 border-gold pt-8">
              <span className="font-display text-sm font-bold text-gold-deep tabular-nums">{p.number}</span>
              <h3 className="mt-3 font-display text-h3 font-bold">{p.title}</h3>
              <p className="mt-4 text-ink-muted">{p.body}</p>
            </Reveal>
          ))}
        </ol>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Key development areas                                            */
/* ------------------------------------------------------------------ */
export function DevelopmentAreas() {
  return (
    <Section tone="ivory" aria-labelledby="areas-heading">
      <Container>
        <SectionHeader
          eyebrow="What you will develop"
          title={<span id="areas-heading">Skills that shape how others see you lead.</span>}
          intro="Six development areas run through our programmes, each focused on situations you face at university and at work."
          layout="split"
        />
        <ul className="mt-16 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {developmentAreas.map((a, i) => {
            const Icon = icons[a.icon];
            return (
              <Reveal as="li" key={a.title} delay={(i % 3) * 100} className="bg-white p-8 md:p-10">
                <IconMark>
                  <Icon className="size-5" strokeWidth={1.5} />
                </IconMark>
                <h3 className="mt-6 font-display text-xl font-bold">{a.title}</h3>
                <p className="mt-3 text-[0.97rem] text-ink-muted">{a.body}</p>
              </Reveal>
            );
          })}
        </ul>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Featured programmes                                              */
/* ------------------------------------------------------------------ */
export function FeaturedProgrammes() {
  return (
    <Section tone="white" aria-labelledby="programmes-heading">
      <Container>
        <SectionHeader
          eyebrow="Programmes"
          title={<span id="programmes-heading">Programmes for every stage of your leadership journey.</span>}
          intro="From your first presentation to leading a team, and to developing communicators across an organisation."
          layout="split"
          action={
            <Button href="/programmes" variant="outline" arrow>
              Compare all programmes
            </Button>
          }
        />
        <div className="mt-16 grid gap-6 md:grid-cols-2">
          {programmes.map((p, i) => (
            <Reveal key={p.slug} delay={(i % 2) * 120}>
              <ProgrammeCard programme={p} index={i} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 7. About the founder                                                */
/* ------------------------------------------------------------------ */
export function FounderSpotlight() {
  return (
    <Section tone="teal" aria-labelledby="founder-heading">
      <Container className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <Reveal className="mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-none">
          <ImagePlaceholder label="Founder portrait" ratio="4/5" tone="navy" />
        </Reveal>
        <Reveal delay={120} className="lg:col-span-6 lg:col-start-7">
          <Eyebrow>Meet the founder</Eyebrow>
          <Heading as="h2" className="mt-6">
            <span id="founder-heading">{site.founder.name}</span>
          </Heading>
          <p className="mt-2 font-display text-lg font-semibold text-(--tone-accent)">Founder, {site.name}</p>
          {/* Bio: replace with the founder's approved biography. No credentials are stated until confirmed. */}
          <div className="mt-8 grid gap-5 text-lead text-mist">
            <p>
              {site.founder.name} founded {site.name} to help students, professionals and organisations
              communicate with clarity and lead with confidence.
            </p>
            <p>
              The approach brings together research-informed frameworks, structured practice and honest
              feedback, so learners leave with skills they can use straight away.
            </p>
          </div>
          <div className="mt-10">
            <Button href="/about" variant="gold" arrow>
              Read the full story
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Training methodology                                             */
/* ------------------------------------------------------------------ */
export function Methodology() {
  return (
    <Section tone="ivory" aria-labelledby="method-heading">
      <Container>
        <SectionHeader
          eyebrow="How we train"
          title={<span id="method-heading">Learning that turns into doing.</span>}
          intro="Every session follows the same four-step cycle, so each skill is understood, rehearsed, refined and used."
          layout="split"
        />
        <div className="relative mt-16">
          <div aria-hidden className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-px bg-gold/50 md:block" />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {methodology.map((m, i) => (
            <Reveal as="li" key={m.number} delay={i * 120} className="relative md:text-center">
              <span className="relative z-10 flex size-12 items-center justify-center rounded-full border border-gold bg-ivory font-display text-sm font-bold text-gold-deep md:mx-auto">
                {m.number}
              </span>
              <h3 className="mt-6 font-display text-h3 font-bold">{m.title}</h3>
              <p className="mt-3 text-ink-muted md:mx-auto md:max-w-[15rem]">{m.body}</p>
            </Reveal>
          ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 9. Testimonials (renders nothing until real, consented testimonials exist) */
/* ------------------------------------------------------------------ */
export function TestimonialsSection() {
  if (publishedTestimonials.length === 0) return null;
  const items = publishedTestimonials.slice(0, 3);
  return (
    <Section tone="white" aria-labelledby="testimonials-heading">
      <Container>
        <SectionHeader
          eyebrow="Learner voices"
          title={<span id="testimonials-heading">In their own words.</span>}
          layout="split"
          action={
            <Button href="/testimonials" variant="outline" arrow>
              All testimonials
            </Button>
          }
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((t) => (
            <Card as="figure" key={t.name + t.consentDate} className="flex flex-col">
              <Quote aria-hidden className="size-7 text-gold" strokeWidth={1.25} />
              <blockquote className="mt-5 flex-1 text-lg leading-relaxed">“{t.quote}”</blockquote>
              <figcaption className="mt-8 border-t border-line pt-5">
                <p className="font-display font-bold">{t.name}</p>
                {t.role && <p className="text-sm text-ink-muted">{t.role}</p>}
              </figcaption>
            </Card>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 10. Free resources                                                  */
/* ------------------------------------------------------------------ */
export function ResourcesPreview() {
  const items = latestResources(3);
  if (items.length === 0) return null;
  return (
    <Section tone="white" aria-labelledby="resources-heading">
      <Container>
        <SectionHeader
          eyebrow="Free resources"
          title={<span id="resources-heading">Practical guides you can use today.</span>}
          intro="Short, practical reads on speaking, leading and starting your career."
          layout="split"
          action={
            <Button href="/resources" variant="outline" arrow>
              Browse all resources
            </Button>
          }
        />
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {items.map((r, i) => (
            <Reveal key={r.slug} delay={i * 100}>
              <ResourceCard resource={r} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 11. Corporate training CTA                                          */
/* ------------------------------------------------------------------ */
export function CorporateCTA() {
  const whatsapp = whatsappHref("Hello, I'd like to discuss corporate training for my organisation.");
  const offers = ["Tailored workshops", "Multi-session programmes", "Leadership cohorts", "Talks for events"];
  return (
    <Section tone="navy" className="overflow-hidden" aria-labelledby="corporate-heading">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_80%_at_0%_100%,rgb(184_149_98/0.14),transparent_70%)]"
      />
      <Container className="relative grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
        <Reveal className="lg:col-span-7">
          <Eyebrow>For organisations</Eyebrow>
          <Heading className="mt-6">
            <span id="corporate-heading">
              Develop confident communicators <Accent>across your organisation.</Accent>
            </span>
          </Heading>
          <Lead className="mt-6 max-w-xl">
            Communication and leadership training designed around your people, your challenges and your goals.
          </Lead>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href="/corporate-training" variant="gold" size="lg" arrow>
              Discuss corporate training
            </Button>
            {whatsapp && (
              <Button
                href={whatsapp}
                variant="outline-light"
                size="lg"
                icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
              >
                WhatsApp
              </Button>
            )}
          </div>
        </Reveal>
        <Reveal delay={120} className="lg:col-span-4 lg:col-start-9">
          <ul className="divide-y divide-line-dark border-y border-line-dark">
            {offers.map((o) => (
              <li key={o}>
                <Link
                  href="/corporate-training"
                  className="group flex items-center justify-between py-5 font-display text-lg font-semibold text-ivory hover:text-gold"
                >
                  {o}
                  <ArrowRight
                    aria-hidden
                    className="size-4 text-gold transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.75}
                  />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ------------------------------------------------------------------ */
/* 12. Newsletter                                                      */
/* ------------------------------------------------------------------ */
export function NewsletterSignup() {
  return (
    <Section tone="ivory" space="sm" aria-labelledby="newsletter-heading">
      <Container>
        <div className="grid gap-10 rounded-card border border-line bg-white p-8 md:p-12 lg:grid-cols-12 lg:items-center lg:gap-10 lg:p-16">
          <div className="lg:col-span-5">
            <Eyebrow>Newsletter</Eyebrow>
            <h2 id="newsletter-heading" className="mt-5 font-display text-h2 font-bold">
              One practical idea, straight to your inbox.
            </h2>
            <p className="mt-4 text-ink-muted">
              Short, useful notes on communication, leadership and professional growth. Unsubscribe any time.
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <NewsletterForm />
          </div>
        </div>
      </Container>
    </Section>
  );
}
