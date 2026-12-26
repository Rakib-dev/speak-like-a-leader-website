# Speak Like a Leader — Website Plan (for approval)

Founder: Md. Rakib Hossain
Tagline: **Think Clearly. Speak Confidently. Lead Effectively.**
Status: Planning only. No code written yet.

---

## 0. Development environment inspection

| Item | Found | Notes |
|---|---|---|
| Working folder | `/home/user`, **empty** | Nothing to overwrite. Not a git repository yet. |
| Node.js | v22.23.5 | Meets Next.js requirements. |
| npm / pnpm | 10.9.9 / 10.28.0 | Will use **npm** (simplest for beginners). |
| git / GitHub CLI | 2.43.0 / 2.89.0 | Available. |
| Vercel CLI | Not installed | Not needed: Vercel deploys straight from GitHub. |
| Disk / memory | 60 GB free / 15 GB | Plenty. |

**Important:** this is a temporary cloud workspace. Files here are deleted when the session ends, so the project must live in a **GitHub repository** from day one. The project lives in the public GitHub repository `speakwithrakib/speak-like-a-leader-website`, and every stage gets committed and pushed there.

---

## 1. Website architecture

### Principles
1. **Static first.** Every page is pre-built at deploy time, so it loads instantly and costs nothing to serve. Only the forms run server code.
2. **Content lives in typed files, not a paid CMS.** Programmes, resources and testimonials are TypeScript/MDX files in the repo. Editing content = editing one file. A CMS can be added later if you hire an editor.
3. **No fabricated content.** Testimonials, client logos, statistics and credentials appear only when you supply real, consented material. Until then the components show honest placeholders or stay hidden.
4. **Portable.** Nothing locks you to one vendor; email/newsletter providers sit behind small adapters you can swap.

### Layers
```
Browser
  └─ Next.js (App Router) pages — pre-rendered HTML + minimal JS
        ├─ /content/*.ts, *.mdx        ← programmes, resources, testimonials, site settings
        ├─ /components/*               ← reusable UI
        └─ /app/api/*                  ← 3 small server functions
              ├─ contact   → validates → emails you (Resend)
              ├─ corporate → validates → emails you (Resend)
              └─ subscribe → validates → adds to newsletter list (MailerLite or Brevo)
```

### Language
Phase 1: English site, with **Noto Sans Bengali loaded and ready** so Bangla quotes/phrases render properly anywhere.
Phase 2 (optional): full Bangla version at `/bn/...` using the same components. Decide after launch.

---

## 2. Sitemap and user journeys

### Sitemap (SEO-friendly URLs)
```
/                                         Home
/about                                    About (platform + founder)
/programmes                               Programmes overview
  /programmes/speak-with-confidence
  /programmes/communicate-to-lead
  /programmes/career-ready-professional
  /programmes/corporate-learning-solutions
/corporate-training                       B2B hub: formats, process, enquiry form
/resources                                Free resources library
  /resources/[slug]                       Individual article / guide / worksheet
/testimonials                             Real testimonials only (honest empty state until then)
/contact                                  Contact form, email, WhatsApp, socials
/privacy-policy
/terms
/sitemap.xml   /robots.txt   (generated)
404 page (branded)
```
`/programmes/corporate-learning-solutions` describes the *programme content*; `/corporate-training` is the *buying page* for HR/L&D (formats, process, enquiry form). They cross-link and are written from different angles so they don't compete in search.

### User journeys
| Visitor | Entry | Path | Conversion |
|---|---|---|---|
| University student | Social post / search "public speaking course" | Home → Programmes → Speak with Confidence / Career Ready | "Enquire" form or WhatsApp |
| Young professional / aspiring leader | Search / LinkedIn | Home → Communicate to Lead → About founder (trust) | Programme enquiry |
| Manager / team leader | LinkedIn / referral | Corporate Training → Corporate Learning Solutions | Corporate enquiry form |
| HR / L&D professional | Search "communication training for employees" | Corporate Training → Methodology → Contact | Corporate enquiry form (with team size, dates, goals) |
| Not ready to buy | Resources article | Resource → related programme | Newsletter sign-up |

Every page ends with one clear next step; WhatsApp and email are reachable from the header (mobile) and footer everywhere.

---

## 3. Homepage wireframe

```
┌──────────────────────────────────────────────────────────────────────┐
│ [SLL monogram] Speak Like a Leader   About  Programmes▾  Corporate     │  1 Navigation (sticky, ivory;
│                                      Resources  Contact  [Enquire →]   │    becomes solid on scroll)
├──────────────────────────────────────────────────────────────────────┤
│  NAVY BACKGROUND                                                       │
│  eyebrow: LEADERSHIP COMMUNICATION                                     │  2 Hero
│  H1: Think Clearly.                         ┌──────────────────────┐   │    – large editorial type
│      Speak Confidently.                     │  Founder portrait     │   │    – gold accent on one line
│      Lead Effectively.                      │  (placeholder until   │   │    – 2 CTAs
│  Sub: Practical, research-informed          │   approved photo)     │   │
│  programmes for students, professionals     └──────────────────────┘   │
│  and organisations.                                                    │
│  [Explore programmes]  [Corporate training →]                          │
├──────────────────────────────────────────────────────────────────────┤
│  IVORY   "Speak Like a Leader is a professional development platform…" │  3 Brand introduction
│          (2-column: statement left, short paragraph right)             │    (editorial, big quote type)
├──────────────────────────────────────────────────────────────────────┤
│  Philosophy:  01 Think Clearly   02 Speak Confidently   03 Lead Effectively │ 4 Philosophy (3 numbered
│               short explanation under each, thin gold rules            │    columns, not icons-in-circles)
├──────────────────────────────────────────────────────────────────────┤
│  Key development areas (6 cards, 3×2):                                 │  5 Development areas
│  Public speaking · Executive presence · Structured thinking ·          │
│  Workplace communication · Presentation design · Interview & career   │
├──────────────────────────────────────────────────────────────────────┤
│  Featured programmes (4 elegant cards, 2×2 on desktop):                │  6 Programmes
│  title · who it's for · 3 outcomes · [View programme →]                │
├──────────────────────────────────────────────────────────────────────┤
│  TEAL  [Portrait]  About the founder — Md. Rakib Hossain               │  7 Founder
│        bio (your approved text only) · [Read full story →]            │
├──────────────────────────────────────────────────────────────────────┤
│  Methodology: Learn → Practise → Feedback → Apply (horizontal steps)  │  8 Training methodology
├──────────────────────────────────────────────────────────────────────┤
│  Testimonials — shown only when ≥1 real, consented testimonial exists; │  9 Testimonials
│  otherwise section is hidden automatically                             │
├──────────────────────────────────────────────────────────────────────┤
│  Free resources: 3 latest guides/articles  [Browse resources →]       │ 10 Resources
├──────────────────────────────────────────────────────────────────────┤
│  NAVY  "Develop communicators across your organisation."              │ 11 Corporate CTA
│        [Discuss corporate training]   [WhatsApp]                      │
├──────────────────────────────────────────────────────────────────────┤
│  IVORY  Newsletter: one practical leadership-communication idea,      │ 12 Newsletter
│         [email field] [Subscribe]  · consent line · privacy link       │
├──────────────────────────────────────────────────────────────────────┤
│  NAVY footer: brand + tagline · Pages · Programmes · Contact ·         │ 13 Footer
│  socials · © Speak Like a Leader · Privacy · Terms                     │
└──────────────────────────────────────────────────────────────────────┘
Mobile: single column; hero portrait moves below headline; nav becomes a
full-screen menu; a slim bottom bar offers [WhatsApp] [Enquire].
```

---

## 4. Visual design system

### Colour tokens
| Token | Hex | Use |
|---|---|---|
| `navy` | #152B36 | Primary dark surfaces, headings on light, footer |
| `gold` | #B89562 | Accents, rules, icons, buttons **on navy**, large display text |
| `gold-deep` | #7E6034 *(derived)* | Gold-coloured **text/links on light backgrounds** |
| `ivory` | #F5F2EB | Main page background |
| `teal` | #344C4A | Secondary dark sections, hover states |
| `white` | #FFFFFF | Cards on ivory, form fields |
| `ink-muted` | navy at ~70% | Body copy secondary |

**Accessibility check (WCAG AA):**
- Navy on ivory ≈ 13:1 ✅ · Ivory on navy ✅ · Gold on navy ≈ 5.2:1 ✅
- Gold #B89562 on ivory ≈ 2.5:1 ❌ → never used for text on light backgrounds; `gold-deep` (≈ 5:1 ✅) is used instead.

### Typography
- Headings: **Manrope** (600/700/800) — geometric, confident, excellent at large sizes.
- Body: **Inter** (400/500/600).
- Bangla: **Noto Sans Bengali** (fallback font in both stacks).
- All self-hosted via `next/font` (no Google requests from visitors' browsers, no layout shift).

Type scale (fluid, scales between mobile and desktop):
| Style | Size | Notes |
|---|---|---|
| Display (hero) | 44 → 84 px | Manrope 800, tight tracking −2% |
| H1 | 36 → 60 px | |
| H2 | 28 → 44 px | |
| H3 | 20 → 26 px | |
| Eyebrow | 12–13 px | Inter 600, uppercase, +12% tracking, gold |
| Body large | 18–20 px | Line-height 1.6 |
| Body | 16–17 px | Max line length ~68 characters |

### Layout, shape and motion
- Container max-width 1200 px; 12-column grid; section spacing 96–160 px desktop / 64–88 px mobile.
- Radius: 4 px (buttons, fields), 12 px (cards). Restrained, not bubbly.
- Cards: white on ivory, 1 px hairline border, very soft shadow on hover only.
- Signature detail: thin gold rules and numbered labels (01, 02, 03) — editorial, not "motivational poster".
- Buttons: Primary = navy fill / ivory text (on light), gold fill / navy text (on dark); Secondary = outline; Tertiary = text link with arrow.
- Icons: Lucide, 1.5 px stroke, gold or navy.
- Motion: gentle fade/slide-up on scroll (CSS + IntersectionObserver, no animation library), 200–400 ms; fully disabled for users with "reduce motion" turned on.
- Photography: warm, natural-light, real training-room and portrait shots. Until you provide approved photos: tasteful navy/teal placeholder blocks with a monogram and alt text — no stock people pretending to be you or your learners.

---

## 5. Component structure

```
speak-like-a-leader/
├─ app/
│  ├─ layout.tsx                 fonts, metadata defaults, header/footer, JSON-LD (Organization)
│  ├─ page.tsx                   Home (composes section components)
│  ├─ about/page.tsx
│  ├─ programmes/page.tsx
│  ├─ programmes/[slug]/page.tsx one template → 4 programme pages
│  ├─ corporate-training/page.tsx
│  ├─ resources/page.tsx
│  ├─ resources/[slug]/page.tsx
│  ├─ testimonials/page.tsx
│  ├─ contact/page.tsx
│  ├─ privacy-policy/page.tsx
│  ├─ terms/page.tsx
│  ├─ not-found.tsx
│  ├─ sitemap.ts  robots.ts  opengraph-image.tsx
│  └─ api/  contact/route.ts  corporate/route.ts  subscribe/route.ts
├─ components/
│  ├─ layout/     Header, MobileMenu, Footer, MobileActionBar, SkipLink
│  ├─ ui/         Button, Container, Section, Eyebrow, Heading, Card, Badge,
│  │              Input, Textarea, Select, Checkbox, FormStatus, ImagePlaceholder, Reveal
│  ├─ sections/   Hero, BrandIntro, Philosophy, DevelopmentAreas, FeaturedProgrammes,
│  │              FounderSpotlight, Methodology, TestimonialsSection, ResourcesPreview,
│  │              CorporateCTA, NewsletterSignup, PageHero, CTABand, FAQ
│  ├─ programme/  ProgrammeCard, ObjectivesList, AudienceList, OutcomesGrid,
│  │              ProgrammeFacts (format/duration), EnquiryPanel
│  ├─ forms/      ContactForm, CorporateEnquiryForm, ProgrammeEnquiryForm, NewsletterForm
│  └─ seo/        JsonLd
├─ content/
│  ├─ site.ts            name, tagline, email, WhatsApp, socials (single source of truth)
│  ├─ programmes.ts      4 programmes (typed: objectives, audience, outcomes, format, FAQs)
│  ├─ testimonials.ts    empty until real; each entry requires name, role, consent=true, date
│  └─ resources/*.mdx    articles and guides
├─ lib/  validation.ts (zod schemas), email.ts (Resend adapter), newsletter.ts (provider adapter),
│        seo.ts (metadata helpers), rate-limit.ts
├─ public/  images/ (placeholders → your photos), favicon, logo
└─ README.md  how to edit content, run locally, deploy
```

### Dependencies (kept deliberately small)
| Package | Why |
|---|---|
| `next`, `react`, `react-dom`, `typescript` | Framework (required) |
| `tailwindcss` (v4) | Styling (requested) |
| `lucide-react` | Icons (requested) |
| `zod` | Checks form input is valid on the server — protects against bad/spam data |
| `@next/mdx` | Write resources as simple Markdown files |
| `resend` *(or plain `fetch`)* | Sends form emails to you |

No UI kits, no animation libraries, no database, no paid CMS.

---

## 6. Technology and deployment plan

| Need | Choice | Why (in plain language) |
|---|---|---|
| Framework | Next.js (latest stable, App Router) + TypeScript | Fast pre-built pages, great SEO, type checking catches mistakes early |
| Styling | Tailwind CSS v4 with brand tokens | Design system lives in one place; consistent spacing/colours |
| Code hosting | GitHub (public repo `speakwithrakib/speak-like-a-leader-website`) | Version history; Vercel deploys from it automatically |
| Website hosting | Vercel | Push to GitHub → site updates in ~1 minute; free HTTPS; preview links for every change |
| Contact + corporate forms | Next.js API route → **Resend** email | Free tier (~3,000 emails/month); you receive each enquiry in your inbox with a reply-to set to the sender |
| Spam protection | Honeypot field + time check + server validation + basic rate limit | Invisible to real users; no CAPTCHA annoyance. Cloudflare Turnstile (free) can be added if spam appears |
| WhatsApp | `https://wa.me/<number>?text=<pre-filled message per programme>` | Zero cost, works on mobile and desktop |
| Newsletter | API route → **MailerLite** (or Brevo) free plan, double opt-in | Free tier is enough to start; swapping provider = changing one file |
| Domain email | Cloudflare Email Routing (free forwarding to your Gmail) or Zoho Mail | `hello@yourdomain` without paying for Google Workspace |
| Analytics | Vercel Web Analytics (free tier) — optional | Privacy-friendly, no cookie banner needed |
| SEO | Next.js Metadata API, `sitemap.ts`, `robots.ts`, generated Open Graph images, JSON-LD | See section 9 |

### ⚠️ One honest flag about Vercel's free plan
Vercel's free **Hobby** plan is, under its terms, for **non-commercial personal use**. A site selling training programmes is commercial. Your options:
1. **Vercel Pro** (~US$20/month) — fully compliant, simplest. *(Recommended once you start taking paid enquiries.)*
2. Start on Hobby while the site is pre-launch/portfolio, upgrade at launch.
3. Host the same code on **Netlify** or **Cloudflare** free tiers, which allow commercial use (slightly more setup).

Please verify current terms/prices at sign-up; they change.

### Deployment workflow
1. Code is committed to GitHub at the end of every stage.
2. You connect the repo to Vercel once (3 clicks; I'll give exact steps).
3. Every change gets a **preview URL** for your review; approved changes merge to `main` → live site.
4. Secrets (Resend key, newsletter key) are stored in Vercel's Environment Variables — never in the code.

---

## 7. Estimated recurring costs

| Item | Minimum (lean) | Recommended (professional) |
|---|---|---|
| Domain (.com) | ~US$12–15 / year | same (a `.com.bd` costs more and needs local paperwork) |
| Hosting | $0 (Vercel Hobby — see flag) or $0 on Netlify/Cloudflare | ~US$20 / month (Vercel Pro) |
| Form emails (Resend) | $0 (free tier) | $0 at expected volume |
| Newsletter | $0 (free tier, up to ~500–1,000 subscribers) | ~US$10–20 / month once the list grows |
| Domain email | $0 (Cloudflare forwarding) | ~US$1–7 / user / month (Zoho / Google Workspace) |
| **Total** | **≈ US$1–2 / month** | **≈ US$21–30 / month** |

One-off optional: professional photography session (strongly recommended for a premium feel).

---

## 8. Development roadmap

Each stage ends with a **checkpoint**: I show you a preview / screenshots, you approve or request changes.

| Stage | Deliverables | Checkpoint |
|---|---|---|
| 1. Brand & architecture | This document | ✅ You approve plan (now) |
| 2. Sitemap & journeys | Final URL list + page-by-page content outline | Approve content outline |
| 3. Design system | Project scaffold, tokens, fonts, UI kit page (`/styleguide`, not indexed) | Approve look & feel |
| 4. Homepage | All 13 sections, placeholder images, real copy drafts | Approve homepage |
| 5. Inner pages | About, Programmes + 4 programme pages, Corporate, Resources, Testimonials, Contact, Legal | Approve pages |
| 6. Responsive optimisation | Tested at 360 / 390 / 768 / 1024 / 1440 px, mobile action bar | Screenshots review |
| 7. Forms & integrations | Contact, corporate, programme enquiry, newsletter, WhatsApp, socials — end-to-end tested | Test submissions reach your inbox |
| 8. SEO | Metadata per page, OG images, sitemap, robots, JSON-LD (Organization, Person, Course, BreadcrumbList, WebSite) | Review titles/descriptions |
| 9. Testing & QA | Build, type-check, lint; automated link checker; Playwright tests for navigation and forms; Lighthouse (target ≥ 95 Performance/Accessibility/SEO); keyboard & screen-reader pass | QA report |
| 10. Deployment | GitHub → Vercel, custom domain, HTTPS, environment variables, Google Search Console submission | 🚀 Launch |

---

## 9. SEO and performance checklist
- Semantic HTML (`header`, `nav`, `main`, `article`, `section`, one `h1` per page), skip-to-content link, visible focus states.
- Unique `<title>` + meta description per page via Metadata API; canonical URLs.
- Open Graph + Twitter cards with auto-generated branded images.
- `sitemap.xml` and `robots.txt` generated from the content files (new resources appear automatically).
- JSON-LD: `Organization`, `Person` (founder), `Course` (each programme), `BreadcrumbList`, `WebSite`, `Article` (resources).
- `next/image` (AVIF/WebP, lazy loading, correct sizes); fonts self-hosted with `display: swap`.
- Near-zero client JavaScript outside forms and the mobile menu.

---

## 10. What I need from you (can arrive progressively)

**Before Stage 4 (copy accuracy):**
1. Founder bio and **only the credentials/experience you want stated** (I will not invent any).
2. Contact email, WhatsApp number (with country code), social profile links.
3. For each programme: format (online/in-person/hybrid), duration, group size, whether to show prices or "enquire for fees".

**Before Stage 10 (launch):**
4. Domain name (owned already, or should I suggest options?).
5. Legal/business name and city for the Privacy Policy and Terms (I'll draft them; a local lawyer should review).
6. Approved photographs (placeholders are used until then).
7. Real testimonials with the person's written permission (the section stays hidden until then).

## 11. Decisions for you
1. **Approve the plan** as written, or list changes.
2. **Hosting**: Vercel Pro at launch (recommended) vs. a free commercial-friendly host.
3. **Bangla**: English-only at launch with Bangla-ready fonts (recommended), or bilingual from day one.
4. **Repository**: ✅ Created — `speakwithrakib/speak-like-a-leader-website` (public). Never commit keys or `.env` files.
