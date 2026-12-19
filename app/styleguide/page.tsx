import type { Metadata } from "next";
import {
  BookOpen,
  Briefcase,
  Lightbulb,
  Mail,
  MessageCircle,
  Mic,
  Presentation,
  Target,
  Users,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Badge, Card, IconMark } from "@/components/ui/Card";
import { Checkbox, FormStatus, Input, Select, Textarea } from "@/components/ui/Form";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Container, Section } from "@/components/ui/Layout";
import { Reveal } from "@/components/ui/Reveal";
import { Accent, Eyebrow, Heading, Lead, Rule } from "@/components/ui/Typography";

/*
 * Internal design-system reference. Not linked from the site and hidden from search engines.
 */
export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "Deep Navy", token: "navy", hex: "#152B36", className: "bg-navy", text: "text-ivory", note: "Primary dark surface, headings" },
  { name: "Muted Gold", token: "gold", hex: "#B89562", className: "bg-gold", text: "text-navy", note: "Accents, buttons on dark. Not for text on light" },
  { name: "Gold Deep", token: "gold-deep", hex: "#7E6034", className: "bg-gold-deep", text: "text-ivory", note: "Gold-toned text on light (5.2:1)" },
  { name: "Warm Ivory", token: "ivory", hex: "#F5F2EB", className: "bg-ivory", text: "text-navy", note: "Main page background" },
  { name: "Forest Teal", token: "teal", hex: "#344C4A", className: "bg-teal", text: "text-ivory", note: "Secondary dark surface" },
  { name: "White", token: "white", hex: "#FFFFFF", className: "bg-white", text: "text-navy", note: "Cards, form fields" },
  { name: "Ink Muted", token: "ink-muted", hex: "#4A5A62", className: "bg-ink-muted", text: "text-ivory", note: "Secondary text on light (6.4:1)" },
  { name: "Mist", token: "mist", hex: "#C3CCCE", className: "bg-mist", text: "text-navy", note: "Secondary text on dark" },
];

const contrast = [
  ["Navy on Ivory", "13.1 : 1", true],
  ["Gold on Navy", "5.3 : 1", true],
  ["Gold Deep on Ivory", "5.2 : 1", true],
  ["Ink Muted on Ivory", "6.4 : 1", true],
  ["Ivory on Teal", "8.2 : 1", true],
  ["Gold on Teal", "3.3 : 1 (large text only)", true],
  ["Gold on Ivory", "2.5 : 1 (not used for text)", false],
] as const;

const typeScale = [
  { label: "Display · Manrope 800", className: "text-display font-extrabold font-display", sample: "Lead Effectively." },
  { label: "H1 · Manrope 800", className: "text-h1 font-extrabold font-display", sample: "Programmes for every stage" },
  { label: "H2 · Manrope 700", className: "text-h2 font-bold font-display", sample: "Leadership is expressed through communication" },
  { label: "H3 · Manrope 600", className: "text-h3 font-semibold font-display", sample: "Speak with Confidence" },
  { label: "Lead · Inter 400", className: "text-lead text-ink-muted", sample: "Practical, research-informed programmes for students, professionals and organisations." },
  { label: "Body · Inter 400", className: "", sample: "Structured practice, honest feedback and real-world application help capable people communicate with clarity and lead with confidence." },
];

function GuideHeader({ number, title, children }: { number: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="mb-10 grid gap-4 md:grid-cols-[1fr_1.2fr] md:items-end">
      <div>
        <Eyebrow number={number}>Design system</Eyebrow>
        <Heading as="h2" className="mt-4">
          {title}
        </Heading>
      </div>
      {children && <Lead className="md:pb-1">{children}</Lead>}
    </div>
  );
}

export default function StyleguidePage() {
  return (
    <main id="main">
      {/* Cover */}
      <Section tone="navy" space="lg">
        <Container>
          <Logo tone="light" />
          <div className="mt-16 max-w-3xl">
            <Eyebrow>Stage 3 · Visual direction</Eyebrow>
            <Heading as="h1" size="display" className="mt-6">
              Think Clearly. <br />
              Speak Confidently. <br />
              <Accent>Lead Effectively.</Accent>
            </Heading>
            <Lead className="mt-8 max-w-2xl">
              The building blocks of the Speak Like a Leader website: colour, type, components and motion. Every
              page will be assembled from these parts.
            </Lead>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button href="#colour" variant="gold" size="lg" arrow>
                Explore the system
              </Button>
              <Button href="#components" variant="outline-light" size="lg">
                Components
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* Colour */}
      <Section id="colour" tone="ivory">
        <Container>
          <GuideHeader number="01" title="Colour">
            Navy and ivory carry the page; gold is used sparingly as a signature accent; teal adds depth for
            secondary sections.
          </GuideHeader>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {colours.map((c, i) => (
              <Reveal key={c.token} delay={i * 60}>
                <div className="overflow-hidden rounded-card border border-line bg-white">
                  <div className={`${c.className} ${c.text} flex h-28 items-end p-4 font-display text-sm font-semibold`}>
                    {c.hex}
                  </div>
                  <div className="p-4">
                    <p className="font-display font-bold">{c.name}</p>
                    <p className="text-sm text-ink-muted">{c.note}</p>
                    <code className="mt-2 inline-block text-xs text-gold-deep">{c.token}</code>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12">
            <Heading as="h3">Accessibility contrast (WCAG AA)</Heading>
            <ul className="mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2">
              {contrast.map(([pair, ratio, ok]) => (
                <li key={pair} className="flex items-center justify-between gap-4 border-b border-line pb-3 text-sm">
                  <span>{pair}</span>
                  <span className={ok ? "font-semibold text-success" : "font-semibold text-error"}>
                    {ok ? "✓" : "✕"} {ratio}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* Typography */}
      <Section tone="white">
        <Container>
          <GuideHeader number="02" title="Typography">
            Manrope for headings: confident and geometric. Inter for reading: clear at every size. Noto Sans
            Bengali for Bangla text.
          </GuideHeader>
          <div className="divide-y divide-line">
            {typeScale.map((t) => (
              <div key={t.label} className="grid gap-3 py-7 md:grid-cols-[12rem_1fr] md:gap-10">
                <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">{t.label}</p>
                <p className={t.className}>{t.sample}</p>
              </div>
            ))}
            <div className="grid gap-3 py-7 md:grid-cols-[12rem_1fr] md:gap-10">
              <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">Eyebrow · Inter 600</p>
              <Eyebrow number="01">Think clearly</Eyebrow>
            </div>
            <div className="grid gap-3 py-7 md:grid-cols-[12rem_1fr] md:gap-10">
              <p className="text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">Bangla · Noto Sans Bengali</p>
              <p lang="bn" className="text-h3 font-semibold">
                পরিষ্কার ভাবুন। আত্মবিশ্বাসের সাথে বলুন। কার্যকরভাবে নেতৃত্ব দিন।
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Buttons */}
      <Section id="components" tone="ivory">
        <Container>
          <GuideHeader number="03" title="Buttons & links">
            One clear primary action per section. Gold buttons appear only on dark backgrounds.
          </GuideHeader>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <p className="mb-6 text-xs font-semibold tracking-[0.12em] text-ink-muted uppercase">On light</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/styleguide#components" arrow>
                  Explore programmes
                </Button>
                <Button href="/styleguide#components" variant="outline">
                  Corporate training
                </Button>
                <Button href="/styleguide#components" variant="link" arrow>
                  Read more
                </Button>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Button size="sm">Small</Button>
                <Button size="md">Medium</Button>
                <Button size="lg">Large</Button>
                <Button disabled>Disabled</Button>
              </div>
            </Card>
            <Section tone="navy" space="none" as="div" className="rounded-card p-7 md:p-8">
              <p className="mb-6 text-xs font-semibold tracking-[0.12em] text-mist uppercase">On dark</p>
              <div className="flex flex-wrap items-center gap-4">
                <Button href="/styleguide#components" variant="gold" arrow>
                  Discuss corporate training
                </Button>
                <Button
                  href="/styleguide#components"
                  variant="outline-light"
                  icon={<MessageCircle aria-hidden className="size-4" strokeWidth={1.75} />}
                >
                  WhatsApp
                </Button>
                <Button href="/styleguide#components" variant="link" arrow>
                  Learn more
                </Button>
              </div>
            </Section>
          </div>
        </Container>
      </Section>

      {/* Cards */}
      <Section tone="white">
        <Container>
          <GuideHeader number="04" title="Cards">
            Elegant white cards on ivory, with a hairline border and a gentle lift when they link somewhere.
          </GuideHeader>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card interactive className="flex flex-col bg-ivory">
              <IconMark>
                <Mic className="size-5" strokeWidth={1.5} />
              </IconMark>
              <Heading as="h3" className="mt-6">
                Speak with Confidence
              </Heading>
              <p className="mt-3 text-ink-muted">Overcome hesitation and speak with clarity in any room.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge>Students</Badge>
                <Badge>Early-career</Badge>
              </div>
              <Rule className="my-6" />
              <Button href="/styleguide" variant="link" arrow className="self-start">
                View programme
              </Button>
            </Card>
            <Card interactive className="flex flex-col">
              <IconMark>
                <Users className="size-5" strokeWidth={1.5} />
              </IconMark>
              <Heading as="h3" className="mt-6">
                Communicate to Lead
              </Heading>
              <p className="mt-3 text-ink-muted">Communication that aligns teams and influences decisions.</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Badge tone="gold">New managers</Badge>
                <Badge>Team leads</Badge>
              </div>
              <Rule className="my-6" />
              <Button href="/styleguide" variant="link" arrow className="self-start">
                View programme
              </Button>
            </Card>
            <Card className="flex flex-col">
              <Eyebrow number="02">Methodology</Eyebrow>
              <Heading as="h3" className="mt-5">
                Practise
              </Heading>
              <p className="mt-3 text-ink-muted">
                Structured speaking exercises turn concepts into skills you can use the same week.
              </p>
            </Card>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-6">
            {[
              [Lightbulb, "Structured thinking"],
              [Mic, "Public speaking"],
              [Target, "Executive presence"],
              [Presentation, "Presentations"],
              [Briefcase, "Career readiness"],
              [BookOpen, "Resources"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof Mic;
              return (
                <div key={label as string} className="flex flex-col items-start gap-3">
                  <IconMark>
                    <I className="size-5" strokeWidth={1.5} />
                  </IconMark>
                  <span className="text-sm font-medium">{label as string}</span>
                </div>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Forms */}
      <Section tone="ivory">
        <Container>
          <GuideHeader number="05" title="Form fields">
            Large, clear fields with visible labels, helpful hints and plain-language error messages.
          </GuideHeader>
          <Card className="mx-auto max-w-3xl">
            <div className="grid gap-6 md:grid-cols-2">
              <Input label="Full name" name="sg-name" required autoComplete="name" placeholder="Your name" />
              <Input label="Work email" name="sg-email" type="email" required hint="We only use this to reply to your enquiry." />
              <Select
                label="I am a…"
                name="sg-role"
                options={[
                  { value: "student", label: "Student" },
                  { value: "professional", label: "Professional" },
                  { value: "organisation", label: "Organisation" },
                ]}
              />
              <Input label="Phone / WhatsApp" name="sg-phone" optional type="tel" />
              <div className="md:col-span-2">
                <Input label="Organisation" name="sg-org" error="Please enter your organisation's name." />
              </div>
              <div className="md:col-span-2">
                <Textarea label="Message" name="sg-message" placeholder="Tell us about your goals…" />
              </div>
              <div className="md:col-span-2">
                <Checkbox
                  name="sg-consent"
                  label="I agree that Speak Like a Leader may use these details to respond to my enquiry."
                />
              </div>
              <div className="flex flex-col gap-4 md:col-span-2">
                <FormStatus status="success">Thank you. Your enquiry has been sent.</FormStatus>
                <FormStatus status="error">Something went wrong. Please try again or email us directly.</FormStatus>
              </div>
              <div className="md:col-span-2">
                <Button icon={<Mail aria-hidden className="size-4" strokeWidth={1.75} />}>Send enquiry</Button>
              </div>
            </div>
          </Card>
        </Container>
      </Section>

      {/* Imagery */}
      <Section tone="white">
        <Container>
          <GuideHeader number="06" title="Imagery placeholders">
            Clearly labelled placeholders hold the space until approved photographs are supplied. No stock
            photos pretending to be real people.
          </GuideHeader>
          <div className="grid gap-6 md:grid-cols-3">
            <ImagePlaceholder label="Founder portrait" ratio="4/5" />
            <ImagePlaceholder label="Workshop in session" ratio="4/5" tone="teal" />
            <ImagePlaceholder label="Speaker on stage" ratio="4/5" tone="ivory" />
          </div>
        </Container>
      </Section>

      {/* Surfaces */}
      <Section tone="teal" space="md">
        <Container>
          <GuideHeader number="07" title="Section tones">
            Pages alternate between ivory, white, navy and teal to create rhythm. Text, eyebrows and focus
            rings adapt automatically to each surface.
          </GuideHeader>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {(["ivory", "white", "navy", "teal"] as const).map((t) => (
              <Section
                key={t}
                tone={t}
                space="none"
                as="div"
                className="rounded-card border border-line-dark p-6"
              >
                <Eyebrow>{t}</Eyebrow>
                <p className="mt-4 font-display text-xl font-bold">Speak Like a Leader</p>
                <Lead className="mt-2 text-base">Secondary text adapts.</Lead>
              </Section>
            ))}
          </div>
        </Container>
      </Section>

      {/* Logo + motion */}
      <Section tone="ivory">
        <Container>
          <GuideHeader number="08" title="Wordmark & motion">
            An interim wordmark built in code, to be replaced by a designed logo whenever you have one.
            Content fades up gently on scroll and stays still for visitors who prefer reduced motion.
          </GuideHeader>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="flex min-h-40 items-center justify-center">
              <Logo />
            </Card>
            <Section tone="navy" space="none" as="div" className="flex min-h-40 items-center justify-center rounded-card">
              <Logo tone="light" />
            </Section>
          </div>
        </Container>
      </Section>
    </main>
  );
}
