# Sudarshan Maurya — Portfolio

A code-editor–styled personal portfolio, built from the Figma design and matched
to the motion in the reference recording. Next.js (App Router) + Tailwind CSS +
Framer Motion, with a working contact-form backend.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack)
- **Tailwind CSS 3**
- **Framer Motion 11** — all scroll/entrance/hover micro-animations
- **Node route handler** for the contact form (no external service required)

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

## Editing content

All copy, projects, experience, tools, and testimonials live in
[`lib/data.ts`](lib/data.ts). Change values there — no component edits needed.

Drop your CV at `public/cv/Sudarshan-Maurya-CV.pdf` (path set in `lib/data.ts`).

## Micro-animations (mirrored from the reference video)

| Animation | Where | Implementation |
|-----------|-------|----------------|
| Line-mask headline reveal | Hero | `components/motion/MaskReveal.tsx` |
| Scroll fade-up + stagger | every section | `components/motion/Reveal.tsx` |
| Right-nav scroll-spy | Index nav | `hooks/useScrollSpy.ts` |
| Live local clock | top bar | `hooks/useClock.ts` |
| Giant watermark parallax | SINCE / WORDS | `useScroll` + `useTransform` |
| Card hover lift + arrow slide | Featured work | Framer `whileHover` variants |
| Animated skill bars | Tech stack | `whileInView` width tween |
| Pulsing "open to work" dot | top bar | CSS keyframes |

Respects `prefers-reduced-motion`.

## Contact backend

`POST /api/contact` validates input (+ honeypot) and **always saves submissions to
`data/messages.json`**, so the form works out of the box with zero config.

Optional, via environment variables (see `.env.example`):

- **Email delivery** — set `RESEND_API_KEY` + `CONTACT_TO` to also email each
  submission (uses [Resend](https://resend.com)).
- **Admin view** — set `ADMIN_TOKEN`, then
  `GET /api/contact` with header `Authorization: Bearer <token>` returns all
  stored messages.

> Note: file storage works on any Node host / VM. On ephemeral serverless
> platforms (e.g. Vercel functions) the JSON file won't persist — enable the
> Resend option or swap `saveToFile` for a database there.

## Layout

Three columns on desktop, stacked on mobile:

- **Left** — fixed profile sidebar (`components/Sidebar.tsx`)
- **Center** — editor column with line-number gutter (`components/CenterColumn.tsx`)
  and the `<!-- section -->` markers
- **Right** — sticky "Index" scroll-spy nav (`components/IndexNav.tsx`)
