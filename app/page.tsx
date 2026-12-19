import { Logo } from "@/components/brand/Logo";
import { Container, Section } from "@/components/ui/Layout";
import { Accent, Eyebrow, Heading, Lead } from "@/components/ui/Typography";

/*
 * Temporary holding page. Replaced by the full homepage in Stage 4.
 */
export default function HomePage() {
  return (
    <main id="main" className="flex flex-1 flex-col">
      <Section tone="navy" space="lg" className="flex flex-1 items-center">
        <Container>
          <Logo tone="light" />
          <div className="mt-16 max-w-3xl">
            <Eyebrow>Coming soon</Eyebrow>
            <Heading as="h1" size="display" className="mt-6">
              Think Clearly. <br />
              Speak Confidently. <br />
              <Accent>Lead Effectively.</Accent>
            </Heading>
            <Lead className="mt-8 max-w-2xl">
              A leadership communication and professional development platform by Md. Rakib Hossain.
            </Lead>
          </div>
        </Container>
      </Section>
    </main>
  );
}
