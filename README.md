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
| 7. Forms & integrations | ✅ Approved |
| 8. SEO | ✅ Approved |
| 9. Testing & QA | ✅ Approved |
| 10. Deployment | 🟡 Test version live at https://speak-like-a-leader-website.vercel.app (Vercel Hobby). Still to do: domain, email, Pro plan (see [docs/LAUNCH.md](docs/LAUNCH.md)) |

## Documents
- [`docs/LAUNCH.md`](docs/LAUNCH.md): **step-by-step guide to putting the site live** (Vercel, domain, email, Google)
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
| `landing/` | Stand-alone registration page for *Stage Fear to Stage Power*, published to GitHub Pages (see [landing/README.md](landing/README.md)) |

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

## Search engines and social sharing
Handled automatically. Nothing needs editing when you add a programme or article.
- **Page titles and descriptions**: set at the top of each page with `pageMetadata()` (`lib/seo.ts`).
- **Share previews** (LinkedIn, Facebook, WhatsApp, X): a branded image is generated for the site, each programme
  and each article (`lib/og.tsx`). Icons for browser tabs and phones are generated the same way.
- **Sitemap** at `/sitemap.xml` and **robots.txt** at `/robots.txt`. Vercel preview copies are hidden from search.
- **Structured data** (`lib/structured-data.tsx`): tells Google about the organisation, founder, programmes,
  articles and breadcrumb trails. It only repeats facts shown on the page. Social links you add to
  `content/site.ts` are included automatically.
- The testimonials page is hidden from search until real testimonials are added.
- **Set `NEXT_PUBLIC_SITE_URL`** in Vercel to the real domain, or links in the sitemap and previews will be wrong.

## Testing
Run everything before publishing a change:

```bash
npm run check
```

That runs the code checks (`lint`, `typecheck`), builds the site, and runs the browser tests in `tests/e2e/`
on a desktop and a phone screen. The first time on a new computer, install the test browser once with
`npx playwright install chromium`.

The browser tests cover:
- **Every page**: loads, has one main heading, fits the screen, no errors.
- **Links**: no broken links or `#section` links anywhere.
- **Navigation**: menus, dropdowns, keyboard use, skip link, visible focus.
- **Forms**: real submissions from start to finish, error messages, spam protection. These use a stand-in for
  the email services, so no real email is sent.
- **SEO**: sitemap, robots.txt, titles, share images, structured data.
- **Accessibility**: automated WCAG 2.2 AA checks (axe) on every page.

## Content rules
- Never commit keys, passwords or `.env` files. Secrets go in Vercel's Environment Variables.
- No invented testimonials, clients, statistics or credentials. Contact details set to `null` in `content/site.ts` stay hidden until real ones are added.
