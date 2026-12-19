import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Layout";
import { Accent, Eyebrow, Heading, Lead } from "@/components/ui/Typography";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <Section tone="navy" space="lg" className="flex min-h-[70vh] items-center">
      <Container>
        <Eyebrow>Error 404</Eyebrow>
        <Heading as="h1" className="mt-6 max-w-3xl">
          This page has moved or <Accent>never existed.</Accent>
        </Heading>
        <Lead className="mt-6 max-w-xl">
          Let&apos;s get you back on track. These pages are a good place to start.
        </Lead>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button href="/" variant="gold" size="lg" arrow>
            Home
          </Button>
          <Button href="/programmes" variant="outline-light" size="lg">
            Programmes
          </Button>
          <Button href="/contact" variant="outline-light" size="lg">
            Contact
          </Button>
        </div>
      </Container>
    </Section>
  );
}
