import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProgrammeCard } from "@/components/programme/ProgrammeCard";
import { Button } from "@/components/ui/Button";
import { CTABand } from "@/components/ui/CTABand";
import { FAQ } from "@/components/ui/FAQ";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Accent } from "@/components/ui/Typography";
import { programmeHref, programmes } from "@/content/programmes";

export const metadata: Metadata = pageMetadata({
  title: "Programmes",
  description: "Compare our leadership communication programmes: public speaking, leadership communication, career readiness and corporate learning solutions.",
  path: "/programmes",
});

const guide = [
  { who: "University student or recent graduate", need: "Speak confidently in class, competitions and interviews", slug: "speak-with-confidence" },
  { who: "Final-year student or job seeker", need: "Prepare for interviews and the workplace", slug: "career-ready-professional" },
  { who: "Aspiring leader or new manager", need: "Lead conversations, meetings and teams", slug: "communicate-to-lead" },
  { who: "HR, L&D or a team leader", need: "Develop communication skills across a team", slug: "corporate-learning-solutions" },
];

const faqs = [
  {
    question: "How do I join a programme?",
    answer:
      "Send an enquiry from the programme's page or the contact page. We will reply with upcoming dates, format and fees, and answer any questions before you decide.",
  },
  {
    question: "I'm not sure which programme is right for me. Can you help?",
    answer:
      "Yes. Tell us a little about your goals in the contact form and we will recommend the programme that fits best.",
  },
  {
    question: "Can a programme be delivered for my team or organisation?",
    answer:
      "Yes. Any programme can be adapted for a group. See Corporate Training for how we design programmes for organisations.",
  },
  {
    question: "Where can I find fees?",
    answer: "Fees depend on the format and group size. We share them with you when you enquire.",
  },
];

export default function ProgrammesPage() {
  return (
    <>
      <PageHero
        eyebrow="Programmes"
        title={
          <>
            Programmes for every stage of your <Accent>leadership journey.</Accent>
          </>
        }
        intro="Practical programmes for students, professionals and organisations, each built around real situations and structured practice."
        crumbs={[{ label: "Programmes" }]}
      />

      {/* Which programme is right for me? */}
      <Section tone="ivory">
        <Container>
          <SectionHeader
            eyebrow="Find your fit"
            title="Which programme is right for me?"
            intro="Start from where you are today. Each programme builds on the same principles."
            layout="split"
          />
          <div className="mt-12 overflow-hidden rounded-card border border-line bg-white">
            <table className="w-full text-left">
              <caption className="sr-only">Programme recommendations by audience</caption>
              <thead className="hidden bg-ivory-200/60 text-sm md:table-header-group">
                <tr>
                  <th scope="col" className="px-6 py-4 font-display font-semibold lg:px-8">If you are…</th>
                  <th scope="col" className="px-6 py-4 font-display font-semibold lg:px-8">And you want to…</th>
                  <th scope="col" className="px-6 py-4 font-display font-semibold lg:px-8">Start with</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {guide.map((g) => {
                  const p = programmes.find((x) => x.slug === g.slug)!;
                  return (
                    <tr key={g.slug} className="grid gap-1 px-6 py-5 md:table-row md:p-0">
                      <td className="font-semibold md:px-6 md:py-5 lg:px-8">{g.who}</td>
                      <td className="text-ink-muted md:px-6 md:py-5 lg:px-8">{g.need}</td>
                      <td className="pt-2 md:px-6 md:py-5 md:pt-5 lg:px-8">
                        <Link
                          href={programmeHref(p.slug)}
                          className="inline-flex items-center gap-2 font-display font-semibold text-navy hover:text-gold-deep"
                        >
                          {p.title}
                          <ArrowRight aria-hidden className="size-4" strokeWidth={1.75} />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Container>
      </Section>

      {/* All programmes */}
      <Section tone="white">
        <Container>
          <SectionHeader eyebrow="All programmes" title="Four programmes, one philosophy." layout="split" />
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {programmes.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 2) * 120}>
                <ProgrammeCard programme={p} index={i} />
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* FAQ */}
      <Section tone="ivory">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <SectionHeader eyebrow="Questions" title="Frequently asked questions" />
          </div>
          <div className="lg:col-span-7 lg:col-start-6">
            <FAQ items={faqs} />
          </div>
        </Container>
      </Section>

      <CTABand
        eyebrow="Not sure yet?"
        title="Tell us your goals and we'll recommend a starting point."
        actions={
          <>
            <Button href="/contact" variant="gold" size="lg" arrow>
              Ask a question
            </Button>
            <Button href="/corporate-training" variant="outline-light" size="lg">
              For organisations
            </Button>
          </>
        }
      />
    </>
  );
}
