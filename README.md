# Speak Like a Leader — Website

**Think Clearly. Speak Confidently. Lead Effectively.**

Website for *Speak Like a Leader*, a leadership communication and professional development platform founded by Md. Rakib Hossain.

## Status
| Stage | Status |
|---|---|
| 1. Brand & architecture | ✅ Approved |
| 2. Sitemap & content outline | ✅ Approved |
| 3. Design system | 🔍 Awaiting review: see `/styleguide` |
| 4–10 | Not started |

## Documents
- [Website plan](docs/PLAN.md): architecture, sitemap, wireframe, design system, tech stack, costs and roadmap
- [Content outline](docs/CONTENT-OUTLINE.md): page-by-page content, URLs and user journeys

## Stack
Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Lucide icons · zod · GitHub · Vercel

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
| `components/brand/` | Interim logo and monogram |
| `content/site.ts` | Site name, tagline, contact details and social links: edit here once, used everywhere |
| `lib/` | Small helpers |
| `docs/` | Planning documents |

## Content rules
- Never commit keys, passwords or `.env` files. Secrets go in Vercel's Environment Variables.
- No invented testimonials, clients, statistics or credentials. Contact details set to `null` in `content/site.ts` stay hidden until real ones are added.
