import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, Mail, MessageCircle } from "lucide-react";
import { CorporateEnquiryForm } from "@/components/forms/CorporateEnquiryForm";
import { Button } from "@/components/ui/Button";
import { Card, IconMark } from "@/components/ui/Card";
import { FAQ } from "@/components/ui/FAQ";
import { icons } from "@/components/ui/icons";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Eyebrow, Heading, Lead } from "@/components/ui/Typography";
import { Accent } from "@/components/ui/Typography";
import { developmentAreas } from "@/content/brand";
import { site } from "@/content/site";
import { emailHref, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = pageMetadata({
  title: "Corporate Training",
  description: "Tailored communication and leadership training for organisations: workshops, multi-session programmes and leadership cohorts designed around your goals.",
  path: "/corporate-training",
});

const challenges = [
  "Ideas that are unclear or get lost in long updates",
  "Meetings that take time without reaching decisions",
  "New managers without leadership communication skills",
  "Low confidence presenting to leaders, clients or large groups",
  "Feedback that is avoided, or delivered in ways that damage trust",
  "Teams that are not aligned on priorities",
];

const formats = [
  { title: "Workshops", body: "Focused half-day or full-day sessions on a specific skill." },
  { title: "Multi-session programmes", body: "Skills built progressively over several weeks, with practice between sessions." },
  { title: "Leadership cohorts", body: "Development for groups of current or emerging leaders." },
  { title: "Talks", body: "Sessions for conferences, events and team gatherings." },
];

const process = [
  { title: "Discover", body: "We learn about your organisation, your people and the challenges you want to address." },
  { title: "Design", body: "We design a programme around your goals, situations and schedule." },
  { title: "Deliver", body: "Interactive, practical sessions where participants practise and receive feedback." },
  { title: "Review", body: "We share observations and recommendations to support learning back on the job." },
];

const faqs = [
  {
    question: "Can the training be customised for our organisation?",
    answer:
      "Yes. Every corporate programme starts with a conversation about your goals, and the content, examples and exercises are adapted to your context.",
  },
  {
    question: "Do you deliver online as well as in person?",
    answer: "We can discuss in-person, online or hybrid delivery depending on your team's needs and locations.",
  },
  {
    question: "How many people can take part?",
    answer:
      "It depends on the format. Practical skills sessions work best in smaller groups so that everyone has time to practise. We'll recommend a group size when we understand your needs.",
  },
  {
    question: "What happens after we send an enquiry?",
    answer:
      "We'll reply by email to arrange a short conversation about your goals, then send a proposal outlining the approach, format and fees.",
  },
];

export default function CorporateTrainingPage() {
  const whatsapp = whatsappHref("Hello, I'd like to discuss corporate training for my organisation.");
  const email = emailHref("Corporate training enquiry");

  return (
    <>
      <PageHero
        eyebrow="Corporate training"
        title={
          <>
            Develop confident communicators and <Accent>effective leaders</Accent> across your organisation.
          </>
        }
        intro="Practical communication and leadership training, designed around your people, your challenges and your goals."
        crumbs={[{ label: "Corporate Training" }]}
        actions={
          <>
            <Button href="#enquire" variant="gold" size="lg" arrow>
              Discuss your needs
            </Button>
            <Button href="/programmes/corporate-learning-solutions" variant="outline-light" size="lg">
              Programme details
            </Button>
          </>
        }
      />

      {/* Challenges */}
      <Section tone="ivory">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Challenges we address</Eyebrow>
            <Heading className="mt-6">When communication improves, teams move faster.</Heading>
            <Lead className="mt-5">Organisations often come to us when they notice challenges like these:</Lead>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {challenges.map((c, i) => (
              <Reveal as="li" key={c} delay={(i % 2) * 80} className="rounded-card border border-line bg-white p-6">
                <span className="font-display text-sm font-bold text-gold-deep tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-2 font-medium">{c}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Training areas */}
      <Section tone="white">
        <Container>
          <SectionHeader
            eyebrow="Training areas"
            title="What we can develop in your teams"
            intro="Combine areas into a programme that fits your organisation."
            layout="split"
          />
          <ul className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {developmentAreas.map((a) => {
              const Icon = icons[a.icon];
              return (
                <li key={a.title} className="bg-white p-8">
                  <IconMark>
                    <Icon className="size-5" strokeWidth={1.5} />
                  </IconMark>
                  <h3 className="mt-5 font-display text-xl font-bold">{a.title}</h3>
                  <p className="mt-2 text-ink-muted">{a.body}</p>
                </li>
              );
            })}
          </ul>
        </Container>
      </Section>

      {/* Formats */}
      <Section tone="navy">
        <Container>
          <SectionHeader
            eyebrow="Delivery formats"
            title="Flexible formats for different goals"
            intro="In person, online or hybrid, scheduled around your team."
            layout="split"
          />
          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {formats.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 100} className="border-t border-gold pt-6">
                <h3 className="font-display text-xl font-bold">{f.title}</h3>
                <p className="mt-3 text-mist">{f.body}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Process */}
      <Section tone="ivory">
        <Container>
          <SectionHeader eyebrow="Our process" title="From first conversation to lasting change" layout="split" />
          <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {process.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 100}>
                <Card className="h-full">
                  <span className="font-display text-sm font-bold text-gold-deep tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 font-display text-h3 font-bold">{p.title}</h3>
                  <p className="mt-3 text-ink-muted">{p.body}</p>
                </Card>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Who we work with: types only, no client logos until real and approved */}
      <Section tone="white" space="sm">
        <Container className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>Who we work with</Eyebrow>
            <h2 className="mt-5 font-display text-h3 font-bold">Designed for organisations of every size</h2>
          </div>
          <ul className="flex flex-wrap gap-3 lg:col-span-8">
            {[
              "Companies & corporates",
              "Startups & growing teams",
              "NGOs & development organisations",
              "Universities & student bodies",
              "Professional associations",
            ].map((t) => (
              <li key={t} className="rounded-full border border-line bg-ivory px-5 py-2.5 text-sm font-medium">
                {t}
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="ivory">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="Questions" title="Frequently asked questions" />
            <Link
              href="/programmes/corporate-learning-solutions"
              className="mt-8 inline-flex items-center gap-2 font-display font-semibold text-navy hover:text-gold-deep"
            >
              See Corporate Learning Solutions
              <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
            </Link>
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FAQ items={faqs} />
          </div>
        </Container>
      </Section>

      {/* Enquiry form */}
      <Section tone="white" id="enquire">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>Corporate enquiry</Eyebrow>
            <Heading className="mt-6">Tell us about your team.</Heading>
            <Lead className="mt-5">
              Share a few details and we&apos;ll be in touch to arrange a conversation about your goals.
            </Lead>
            {(whatsapp || email) && (
              <ul className="mt-8 grid gap-3">
                {email && (
                  <li>
                    <a href={email} className="inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-deep">
                      <Mail aria-hidden className="size-4 text-gold-deep" strokeWidth={1.75} />
                      {site.contact.email}
                    </a>
                  </li>
                )}
                {whatsapp && (
                  <li>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-deep">
                      <MessageCircle aria-hidden className="size-4 text-gold-deep" strokeWidth={1.75} />
                      WhatsApp
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          <Card className="lg:col-span-7 lg:col-start-6">
            <CorporateEnquiryForm />
          </Card>
        </Container>
      </Section>
    </>
  );
}
