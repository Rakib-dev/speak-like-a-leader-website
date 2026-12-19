import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { courseSchema, JsonLd } from "@/lib/structured-data";
import { notFound } from "next/navigation";
import { CalendarDays, Check, Clock, Layers, Mail, MessageCircle, Users } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { CorporateEnquiryForm } from "@/components/forms/CorporateEnquiryForm";
import { ProgrammeCard } from "@/components/programme/ProgrammeCard";
import { Methodology } from "@/components/sections/home";
import { Button } from "@/components/ui/Button";
import { Badge, Card } from "@/components/ui/Card";
import { FAQ } from "@/components/ui/FAQ";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Eyebrow, Heading, Lead } from "@/components/ui/Typography";
import { getProgramme, programmeHref, programmes, type Programme } from "@/content/programmes";
import { site } from "@/content/site";
import { emailHref, whatsappHref } from "@/lib/contact";

export function generateStaticParams() {
  return programmes.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/programmes/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) return {};
  return pageMetadata({
    title: programme.title,
    description: programme.summary,
    path: programmeHref(slug),
    image: `${programmeHref(slug)}/opengraph-image`,
  });
}

function Facts({ programme }: { programme: Programme }) {
  const facts = [
    { icon: Layers, label: "Format", value: programme.facts.format },
    { icon: Clock, label: "Duration", value: programme.facts.duration },
    { icon: Users, label: "Group size", value: programme.facts.groupSize },
    { icon: CalendarDays, label: "Level", value: programme.facts.level },
  ].filter((f) => f.value);

  return (
    <Card className="bg-white/[0.97]">
      <p className="font-sans text-eyebrow font-semibold text-gold-deep uppercase">At a glance</p>
      {facts.length > 0 && (
        <dl className="mt-5 grid gap-4">
          {facts.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-start gap-3">
              <Icon aria-hidden className="mt-0.5 size-5 text-gold-deep" strokeWidth={1.5} />
              <div>
                <dt className="text-sm text-ink-muted">{label}</dt>
                <dd className="font-semibold">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
      )}
      <p className="mt-5 border-t border-line pt-5 text-sm text-ink-muted">
        Upcoming dates, format and fees are shared when you enquire.
      </p>
    </Card>
  );
}

export default async function ProgrammePage({ params }: PageProps<"/programmes/[slug]">) {
  const { slug } = await params;
  const programme = getProgramme(slug);
  if (!programme) notFound();

  const corporate = programme.enquiryType === "corporate";
  const whatsapp = whatsappHref(`Hello, I'd like to know more about ${programme.title}.`);
  const email = emailHref(`Enquiry: ${programme.title}`);
  const others = programmes.filter((p) => p.slug !== programme.slug);

  return (
    <>
      <JsonLd data={courseSchema(programme, programmeHref(slug))} />
      <PageHero
        eyebrow="Programme"
        title={programme.title}
        intro={programme.promise}
        crumbs={[{ label: "Programmes", href: "/programmes" }, { label: programme.title }]}
        actions={
          <>
            <Button href="#enquire" variant="gold" size="lg" arrow>
              {corporate ? "Discuss your needs" : "Enquire about this programme"}
            </Button>
            {whatsapp && (
              <Button
                href={whatsapp}
                variant="outline-light"
                size="lg"
                icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
              >
                Ask on WhatsApp
              </Button>
            )}
          </>
        }
        aside={<Facts programme={programme} />}
      />

      {/* Overview and audience */}
      <Section tone="ivory">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <Eyebrow>Overview</Eyebrow>
            <div className="mt-6 grid gap-5 text-lead text-ink-muted">
              {programme.overview.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
            <Card>
              <h2 className="font-display text-h3 font-bold">Who it&apos;s for</h2>
              <ul className="mt-6 grid gap-4">
                {programme.whoFor.map((w) => (
                  <li key={w} className="flex gap-3">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-gold-deep" strokeWidth={2} />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-6">
                {programme.audienceTags.map((t) => (
                  <Badge key={t}>{t}</Badge>
                ))}
              </div>
            </Card>
          </Reveal>
        </Container>
      </Section>

      {/* Objectives */}
      <Section tone="white">
        <Container>
          <SectionHeader
            eyebrow="Learning objectives"
            title="What you will learn"
            intro="Each objective is practised, not just discussed."
            layout="split"
          />
          <ol className="mt-14 grid gap-6 md:grid-cols-2">
            {programme.objectives.map((o, i) => (
              <Reveal as="li" key={o} delay={(i % 2) * 100} className="flex gap-5 border-t-2 border-gold pt-6">
                <span className="font-display text-sm font-bold text-gold-deep tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-xl font-semibold">{o}</span>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Outcomes */}
      <Section tone="teal">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Eyebrow>Outcomes</Eyebrow>
            <Heading className="mt-6">What you&apos;ll be able to do</Heading>
            <Lead className="mt-5">By the end of the programme, you will be able to:</Lead>
          </div>
          <ul className="grid gap-4 lg:col-span-6 lg:col-start-7">
            {programme.outcomes.map((o, i) => (
              <Reveal
                as="li"
                key={o}
                delay={i * 100}
                className="flex items-start gap-4 rounded-card border border-line-dark bg-white/[0.04] p-6"
              >
                <Check aria-hidden className="mt-1 size-5 shrink-0 text-gold" strokeWidth={2} />
                <span className="text-lg text-ivory">{o}</span>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      {/* Modules */}
      <Section tone="ivory">
        <Container>
          <SectionHeader
            eyebrow={corporate ? "Delivery options" : "Programme outline"}
            title={corporate ? "Ways we can work together" : "Modules"}
            intro={
              corporate
                ? "Each option is designed around your organisation's goals and schedule."
                : "Modules build on each other, from foundations to confident application."
            }
            layout="split"
          />
          <ol className="mt-14 divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
            {programme.modules.map((m, i) => (
              <li key={m.title} className="grid gap-2 p-6 md:grid-cols-[5rem_1fr] md:items-baseline md:p-8">
                <span className="font-display text-sm font-bold text-gold-deep tabular-nums">
                  {corporate ? `Option ${i + 1}` : `Module ${i + 1}`}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{m.title}</h3>
                  {m.description && <p className="mt-2 text-ink-muted">{m.description}</p>}
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </Section>

      <Methodology />

      {programme.faqs.length > 0 && (
        <Section tone="white">
          <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionHeader eyebrow="Questions" title="Frequently asked questions" />
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <FAQ items={programme.faqs} />
            </div>
          </Container>
        </Section>
      )}

      {/* Enquiry */}
      <Section tone="white" id="enquire">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Eyebrow>Enquire</Eyebrow>
            <Heading className="mt-6">
              {corporate ? "Let's discuss your organisation's needs." : `Interested in ${programme.title}?`}
            </Heading>
            <Lead className="mt-5">
              {corporate
                ? "Share a few details and we will arrange a conversation to understand your goals."
                : "Send a short enquiry and we will reply with upcoming dates, format and fees."}
            </Lead>
            {(whatsapp || email) && (
              <ul className="mt-8 grid gap-3">
                {whatsapp && (
                  <li>
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-deep">
                      <MessageCircle aria-hidden className="size-4 text-gold-deep" strokeWidth={1.75} />
                      Message us on WhatsApp
                    </a>
                  </li>
                )}
                {email && (
                  <li>
                    <a href={email} className="inline-flex items-center gap-2 font-semibold text-navy hover:text-gold-deep">
                      <Mail aria-hidden className="size-4 text-gold-deep" strokeWidth={1.75} />
                      {site.contact.email}
                    </a>
                  </li>
                )}
              </ul>
            )}
          </div>
          <Card className="lg:col-span-7 lg:col-start-6">
            {corporate ? <CorporateEnquiryForm /> : <ContactForm programme={programme.slug} idPrefix={`enquiry-${programme.slug}`} />}
          </Card>
        </Container>
      </Section>

      {/* Related */}
      <Section tone="ivory">
        <Container>
          <SectionHeader eyebrow="Explore further" title="Other programmes" layout="split" />
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <ProgrammeCard key={p.slug} programme={p} index={programmes.indexOf(p)} />
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
