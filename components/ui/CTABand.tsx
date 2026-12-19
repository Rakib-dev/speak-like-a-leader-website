import type { ReactNode } from "react";
import { Container, Section, type Tone } from "./Layout";
import { Eyebrow, Heading, Lead } from "./Typography";

/** Closing call-to-action band used at the end of inner pages. */
export function CTABand({
  eyebrow,
  title,
  intro,
  actions,
  tone = "navy",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  actions: ReactNode;
  tone?: Tone;
}) {
  return (
    <Section tone={tone}>
      <Container className="grid gap-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow>{eyebrow}</Eyebrow>
          <Heading className="mt-6">{title}</Heading>
          {intro && <Lead className="mt-5 max-w-xl">{intro}</Lead>}
        </div>
        <div className="flex flex-col gap-4 sm:flex-row lg:col-span-5 lg:justify-end">{actions}</div>
      </Container>
    </Section>
  );
}
