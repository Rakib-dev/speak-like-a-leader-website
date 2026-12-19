import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { articleSchema, JsonLd } from "@/lib/structured-data";
import { notFound } from "next/navigation";
import { NewsletterSignup } from "@/components/sections/home";
import { ProgrammeCard } from "@/components/programme/ProgrammeCard";
import { Badge } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/Typography";
import { getProgramme, programmes } from "@/content/programmes";
import { getResource, resourceBodies, resourceHref, resources } from "@/content/resources";
import { site } from "@/content/site";

export function generateStaticParams() {
  return resources.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const resource = getResource(slug);
  if (!resource) return {};
  return pageMetadata({
    title: resource.title,
    description: resource.summary,
    path: resourceHref(slug),
    type: "article",
    publishedTime: resource.published,
    image: `${resourceHref(slug)}/opengraph-image`,
  });
}

const dateFormat = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export default async function ResourcePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const resource = getResource(slug);
  const loadBody = resourceBodies[slug];
  if (!resource || !loadBody) notFound();

  const { default: Body } = await loadBody();
  const programme = resource.relatedProgramme ? getProgramme(resource.relatedProgramme) : undefined;

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: resource.title,
          summary: resource.summary,
          published: resource.published,
          path: resourceHref(slug),
        })}
      />
      <PageHero
        eyebrow={resource.type}
        title={resource.title}
        intro={resource.summary}
        crumbs={[{ label: "Resources", href: "/resources" }, { label: resource.title }]}
      />
      <Section tone="white">
        <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <aside className="lg:col-span-3">
            <dl className="grid gap-5 border-t border-line pt-6 text-sm lg:sticky lg:top-28">
              <div>
                <dt className="text-ink-muted">Published by</dt>
                <dd className="mt-1 font-semibold">{site.name}</dd>
              </div>
              <div>
                <dt className="text-ink-muted">Published</dt>
                <dd className="mt-1 font-semibold">
                  <time dateTime={resource.published}>{dateFormat.format(new Date(resource.published))}</time>
                </dd>
              </div>
              <div>
                <dt className="text-ink-muted">Reading time</dt>
                <dd className="mt-1 font-semibold">{resource.readingMinutes} minutes</dd>
              </div>
              <div>
                <dt className="sr-only">Type</dt>
                <dd>
                  <Badge tone="gold">{resource.type}</Badge>
                </dd>
              </div>
            </dl>
          </aside>
          <article className="prose lg:col-span-8 lg:col-start-5">
            <Body />
          </article>
        </Container>
      </Section>
      {programme && (
        <Section tone="ivory" space="sm">
          <Container className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
            <div className="lg:col-span-5">
              <Eyebrow>Go further</Eyebrow>
              <h2 className="mt-5 font-display text-h2 font-bold">Practise this with guidance and feedback.</h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <ProgrammeCard programme={programme} index={programmes.indexOf(programme)} />
            </div>
          </Container>
        </Section>
      )}
      <NewsletterSignup />
    </>
  );
}
