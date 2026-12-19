import type { ComponentType } from "react";
import { TriangleAlert } from "lucide-react";
import { Container, Section } from "./Layout";
import { PageHero } from "./PageHero";
import { site } from "@/content/site";

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Shared layout for the Privacy Policy and Terms pages. */
export function LegalPage({ title, Body }: { title: string; Body: ComponentType }) {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={title}
        intro={
          <>
            Last updated{" "}
            <time dateTime={site.legal.lastUpdated}>{dateFormat.format(new Date(site.legal.lastUpdated))}</time>
          </>
        }
        crumbs={[{ label: title }]}
      />
      <Section tone="white">
        <Container>
          {!site.legal.reviewed && (
            <div
              role="note"
              className="mb-12 flex max-w-prose gap-3 rounded-xs border-l-4 border-gold bg-gold-soft/50 p-5 text-sm text-ink"
            >
              <TriangleAlert aria-hidden className="mt-0.5 size-5 shrink-0 text-gold-deep" strokeWidth={1.75} />
              <p>
                <strong>Draft:</strong> this page is awaiting legal review and may change before the website
                launches.
              </p>
            </div>
          )}
          <article className="prose">
            <Body />
          </article>
        </Container>
      </Section>
    </>
  );
}
