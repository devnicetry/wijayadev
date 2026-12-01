# wijayadev.com

An opening page for **wijayadev** — an independent digital studio working where engineering, accounting and technology overlap.

Built with Vite, React, TypeScript and hand-written CSS. All visuals are generated with Canvas and CSS; there are no stock images or imaginary client projects.

## Run locally

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

Requires Node.js 22+.

## Deploy

Deploy to Vercel with:

- Framework preset: **Vite**
- Build command: **npm run build**
- Output directory: **dist**

Then point the `wijayadev.com` domain at the project.

## Content

All copy, links and facts live in [`src/content.ts`](src/content.ts). Edit that file to update:

- the brand, descriptor, email, WhatsApp/phone, website and GitHub links
- the three focus areas and their tags
- the studio facts
- the capabilities and technologies
- the availability label

**Contact note:** the site uses the public email and WhatsApp number
(`0813-1614-9820`) currently configured in `src/content.ts`. Replace the email
with a `@wijayadev.com` address when that mailbox is ready.

**Content note:** there are no invented clients, projects, metrics or case
studies here. The Focus section describes the three real disciplines:
engineering (naval architecture), accounting and technology. The capabilities
and tools come from the real professional background.

## Structure

- Hero — animated globe, discipline statement and contact CTA
- Focus — Engineering / Accounting / Technology, with real tools and background
- Studio — background, facts, GitHub consistency panel and an accessible capabilities accordion
- Contact — real email, WhatsApp/phone, website, GitHub and local time

## GitHub contribution snapshot

The heatmap in the Studio section is real GitHub activity for
[`@devnicetry`](https://github.com/devnicetry), stored in
[`src/data/github.ts`](src/data/github.ts). It currently shows 612 contributions
from Nov 30, 2025 to Dec 1, 2026.

Refresh the snapshot with:

```bash
npm run sync:github
```

The script pulls the public contribution calendar from GitHub and regenerates
the data file. The site itself makes no runtime requests to GitHub.

## Technical notes

- Procedural globe and particle artwork: `src/components/DotField.tsx`
- Smooth scrolling with Lenis, disabled for reduced-motion users
- Custom cursor only on fine-pointer devices
- Intro loader appears once per browser session
- Accessible focus handling, skip link and reduced-motion support
- No backend, no tracking, no external image requests

Fonts: Inter Tight, Instrument Serif, JetBrains Mono via Fontsource (SIL Open Font License). Smooth scrolling: Lenis (MIT).
