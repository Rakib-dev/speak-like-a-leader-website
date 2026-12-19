import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Mail, MessageCircle } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Card } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Layout";
import { PageHero } from "@/components/ui/PageHero";
import { Accent } from "@/components/ui/Typography";
import { site } from "@/content/site";
import { emailHref, socialLinks, whatsappHref } from "@/lib/contact";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: `Get in touch with ${site.name} about programmes, corporate training or any question.`,
  path: "/contact",
});

export default function ContactPage() {
  const email = emailHref();
  const whatsapp = whatsappHref("Hello, I'd like to know more about Speak Like a Leader.");
  const socials = socialLinks();

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Let&apos;s talk about <Accent>your goals.</Accent>
          </>
        }
        intro="Whether you're choosing a programme or planning training for a team, we're happy to help."
        crumbs={[{ label: "Contact" }]}
      />

      <Section tone="ivory">
        <Container className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Contact options */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            {email && (
              <a href={email} className="group">
                <Card interactive>
                  <Mail aria-hidden className="size-6 text-gold-deep" strokeWidth={1.5} />
                  <p className="mt-4 font-display text-lg font-bold">Email</p>
                  <p className="mt-1 text-ink-muted">{site.contact.email}</p>
                </Card>
              </a>
            )}
            {whatsapp && (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="group">
                <Card interactive>
                  <MessageCircle aria-hidden className="size-6 text-gold-deep" strokeWidth={1.5} />
                  <p className="mt-4 font-display text-lg font-bold">WhatsApp</p>
                  <p className="mt-1 text-ink-muted">Send us a message</p>
                </Card>
              </a>
            )}
            <Link href="/corporate-training#enquire" className="group">
              <div
                data-surface="dark"
                className="rounded-card bg-navy p-7 text-ivory transition-[box-shadow,transform] duration-300 group-hover:-translate-y-0.5 group-hover:shadow-lift md:p-8"
              >
                <Building2 aria-hidden className="size-6 text-gold" strokeWidth={1.5} />
                <p className="mt-4 font-display text-lg font-bold text-ivory">Enquiring for an organisation?</p>
                <p className="mt-1 text-mist">Use the corporate enquiry form so we can prepare for our conversation.</p>
                <span className="mt-4 inline-flex items-center gap-2 font-semibold text-gold">
                  Corporate enquiry
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
                </span>
              </div>
            </Link>
            {socials.length > 0 && (
              <Card>
                <p className="font-display text-lg font-bold">Follow us</p>
                <ul className="mt-3 grid gap-2">
                  {socials.map((s) => (
                    <li key={s.key}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ink-muted hover:text-navy">
                        {s.label}
                        <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            )}
            {site.contact.responseTime && (
              <p className="px-1 text-sm text-ink-muted">We usually reply {site.contact.responseTime}.</p>
            )}
          </div>

          {/* Form */}
          <Card className="lg:col-span-8">
            <h2 className="font-display text-h3 font-bold">Send us a message</h2>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>
        </Container>
      </Section>
    </>
  );
}
