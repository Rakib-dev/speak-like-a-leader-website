import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import { Container, Section, type Tone } from "./Layout";
import { Eyebrow, Heading, Lead } from "./Typography";

/**
 * Opening band for inner pages: breadcrumbs, eyebrow, the page's single <h1>, intro and actions.
 */
export function PageHero({
  eyebrow,
  title,
  intro,
  crumbs,
  actions,
  aside,
  tone = "navy",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  crumbs: Crumb[];
  actions?: ReactNode;
  /** Optional content beside the text on large screens (e.g. facts or an image). */
  aside?: ReactNode;
  tone?: Tone;
}) {
  return (
    <Section tone={tone} space="none" className="overflow-hidden">
      {tone === "navy" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(55%_80%_at_90%_0%,rgb(184_149_98/0.14),transparent_70%)]"
        />
      )}
      <Container className="relative pt-10 pb-20 md:pt-14 md:pb-24 lg:pb-28">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "mt-12 grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-10" : "mt-12"}>
          <div className={aside ? "lg:col-span-7" : "max-w-4xl"}>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Heading as="h1" className="mt-6">
              {title}
            </Heading>
            {intro && <Lead className="mt-7 max-w-2xl">{intro}</Lead>}
            {actions && <div className="mt-10 flex flex-col gap-4 sm:flex-row">{actions}</div>}
          </div>
          {aside && <div className="lg:col-span-4 lg:col-start-9">{aside}</div>}
        </div>
      </Container>
    </Section>
  );
}
