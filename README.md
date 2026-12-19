# Speak Like a Leader — Website

**Think Clearly. Speak Confidently. Lead Effectively.**

Website for *Speak Like a Leader*, a leadership communication and professional development platform founded by Md. Rakib Hossain.

## Status
| Stage | Status |
|---|---|
| 1. Brand & architecture | ✅ Approved |
| 2. Sitemap & content outline | ✅ Approved |
| 3. Design system | ✅ Approved (reference at `/styleguide`) |
| 4. Homepage | ✅ Approved |
| 5. Inner pages | ✅ Approved |
| 6. Responsive optimisation | ✅ Approved |
| 7. Forms & integrations | 🔍 Awaiting review |
| 8–10 | Not started |

## Documents
- [Website plan](docs/PLAN.md): architecture, sitemap, wireframe, design system, tech stack, costs and roadmap
- [Content outline](docs/CONTENT-OUTLINE.md): page-by-page content, URLs and user journeys

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · MDX · Lucide icons · zod · GitHub · Vercel

## Run it on your computer
Requires [Node.js](https://nodejs.org) 20.9 or newer.

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000 (the design system is at http://localhost:3000/styleguide).

Other commands: `npm run build` (production build) · `npm run lint` (code checks).

## Where things live
| Folder | What it contains |
|---|---|
| `app/` | Pages (each folder is a URL) and global styles (`globals.css` holds all design tokens) |
| `components/ui/` | Reusable building blocks: Button, Section, Container, Heading, Card, form fields, Reveal |
| `components/layout/` | Header, Footer, mobile action bar |
| `components/sections/` | Page sections (homepage sections live in `home.tsx`) |
| `components/forms/` | Contact, corporate enquiry and newsletter forms |
| `app/api/` | The server side of the forms: `contact`, `corporate`, `subscribe` |
| `components/brand/` | Interim logo and monogram |
| `content/site.ts` | Site name, tagline, contact details and social links: edit here once, used everywhere |
| `content/programmes.ts` | The four programmes (draft text to confirm) |
| `content/brand.ts` | Philosophy, development areas, methodology |
| `content/resources.ts` | Free resources list (title, summary, type, date) |
| `content/articles/*.mdx` | Resource article text, written in Markdown |
| `content/legal/*.mdx` | Privacy Policy and Terms text |
| `content/forms.ts` | Dropdown and checkbox options used in the forms |
| `content/testimonials.ts` | Real, consented testimonials only (empty until supplied) |
| `lib/` | Small helpers; `lib/validation.ts` holds the form rules, `lib/server/` sends email and handles spam |
| `docs/` | Planning documents |

## Common edits
**Add a resource article**
1. Create `content/articles/your-article-slug.mdx` and write the article in Markdown.
2. Add an entry with the same slug to the `resources` list in `content/resources.ts`.
3. Add one line for it to `resourceBodies` in the same file.

**Add a testimonial**: only with the person's written permission. Add an entry to `content/testimonials.ts`; the homepage and Testimonials page show it automatically.

**Add contact details**: fill in `contact` and `social` in `content/site.ts`; WhatsApp, email and social links appear across the site automatically.

**Legal pages**: fill in `legal` in `content/site.ts`. The "Draft" notice disappears when `reviewed` is set to `true` after legal review.

## Forms and email
Every form is checked twice: in the browser (quick feedback) and on the server (the real check).
Spam protection needs no third-party service: a hidden trap field, a "submitted too fast" check, and a limit of
5 submissions per visitor every 10 minutes. Suspected bots are told "thank you" but nothing is sent.

**Where messages go**
- Contact and programme enquiries, and corporate enquiries, are emailed to you through [Resend](https://resend.com).
  Pressing reply in your inbox answers the visitor directly.
- Newsletter sign-ups go to [MailerLite](https://www.mailerlite.com). Until MailerLite is connected,
  each sign-up is emailed to you instead.

**Switching it on** (once, in Vercel → Project → Settings → Environment Variables): copy the names from
`.env.example` and fill in the values. Keys never go in the code or in Git.

**If nothing is set up**, the forms tell visitors politely that they aren't accepting messages yet: they never
claim a message was sent when it wasn't. On your own computer (`npm run dev`), forms pretend to succeed and print
the submission in the terminal, so you can test them without keys.

> The request formats used for Resend and MailerLite follow their public APIs but have only been tested against a
> local stand-in so far. Send one real test of each form after connecting the accounts (Stage 10 checklist).

## Content rules
- Never commit keys, passwords or `.env` files. Secrets go in Vercel's Environment Variables.
- No invented testimonials, clients, statistics or credentials. Contact details set to `null` in `content/site.ts` stay hidden until real ones are added.
