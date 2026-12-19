import { cacheLife } from "next/cache";
import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Layout";
import { footerNav } from "@/content/navigation";
import { site } from "@/content/site";
import { emailHref, socialLinks, whatsappHref } from "@/lib/contact";

/** The year is read when the site is built and kept until the next deploy (Next.js requires time reads to be cached). */
async function CopyrightYear() {
  "use cache";
  cacheLife("max");
  return <>{new Date().getFullYear()}</>;
}

function FooterColumn({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <h2 className="font-sans text-eyebrow font-semibold text-gold uppercase">{title}</h2>
      <ul className="mt-4 grid gap-1">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-1.5 text-mist transition-colors hover:text-ivory">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const email = emailHref();
  const whatsapp = whatsappHref("Hello, I'd like to know more about Speak Like a Leader.");
  const socials = socialLinks();

  return (
    <footer data-surface="dark" className="bg-navy pt-20 pb-28 text-ivory sm:pb-10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:gap-10">
          <div className="max-w-sm">
            <Link href="/" className="inline-block rounded-xs">
              <Logo tone="light" />
              <span className="sr-only">, home</span>
            </Link>
            <p className="mt-6 font-display text-lg font-semibold text-ivory">{site.tagline}</p>
            <p className="mt-3 text-sm leading-relaxed text-mist">
              Developing confident communicators, effective leaders and workplace-ready professionals.
            </p>
          </div>

          <FooterColumn title="Programmes" links={footerNav.programmes} />
          <FooterColumn title="Company" links={footerNav.company} />

          <div>
            <h2 className="font-sans text-eyebrow font-semibold text-gold uppercase">Get in touch</h2>
            <ul className="mt-4 grid gap-1 [&_a]:py-1.5">
              {email && (
                <li>
                  <a href={email} className="inline-flex items-center gap-2 text-mist hover:text-ivory">
                    <Mail aria-hidden className="size-4 text-gold" strokeWidth={1.5} />
                    {site.contact.email}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a
                    href={whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-mist hover:text-ivory"
                  >
                    <MessageCircle aria-hidden className="size-4 text-gold" strokeWidth={1.5} />
                    WhatsApp
                  </a>
                </li>
              )}
              <li>
                <Link href="/contact" className="text-mist hover:text-ivory">
                  Contact form
                </Link>
              </li>
              {socials.map((s) => (
                <li key={s.key}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-mist hover:text-ivory"
                  >
                    {s.label}
                    <ArrowUpRight aria-hidden className="size-3.5" strokeWidth={1.5} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line-dark pt-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CopyrightYear /> {site.name}. Founded by {site.founder.name}.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-1 [&_a]:inline-block [&_a]:py-1.5">
            {footerNav.legal.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
