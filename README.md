# ericpierpont.com

Personal site for Eric Pierpont, a full-stack web developer in Portland, Maine. The career is presented as a deploy log: a pipeline intro, a changelog of roles, and case studies.

Next.js (App Router, Cache Components) · TypeScript (strict) · Tailwind CSS v4 · MDX via `next-mdx-remote` · deployed on Vercel.

## Local development

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build; every page is prerendered
npm run lint
```

Node 20+.

## Where things live

| What | Where |
| --- | --- |
| Name, tagline, bio, availability, links | `site.config.ts` |
| Changelog (experience) | `content/experience.ts` |
| Case studies | `content/work/*.mdx` → `/work/[slug]` |
| Notes | `content/notes/*.mdx` → `/notes/[slug]`, `/notes/rss.xml` |
| Pipeline intro lines | `src/lib/pipeline.ts` (also used by the OG image) |
| Theme colors and fonts | `src/app/globals.css` (`@theme`), `src/app/layout.tsx` |

Anything still marked `TODO` in those files is a placeholder. `TODO(verify)` means the value came from the previous version of the site and needs checking.

## Toggle availability

In `site.config.ts`:

```ts
availability: {
  available: true,               // false = amber "booked" badge
  availableText: "available for contract",
  unavailableText: "booked through Q1",
},
```

The badge appears in the hero and in the OG image.

## Add a note

Create `content/notes/my-post.mdx`:

```mdx
---
title: What media CMSs get wrong
date: 2027-01-15
summary: One line shown on the index and in RSS.
---

Body in Markdown/MDX.
```

The filename is the slug (lowercase letters, numbers and hyphens). Add `draft: true` to keep a post out of the index, RSS and sitemap.

## Add a case study

Create `content/work/my-project.mdx`:

```mdx
---
title: Project name
summary: One-line description for the card.
order: 4                 # position on the home page, lowest first
year: "2026"
role: What you did
url: https://example.com # optional
stack: [Next.js, TypeScript]
label: experimental      # optional amber label
---

## Problem
## System

<Diagram
  title="How it fits together"
  nodes={[
    { label: "Input", note: "what arrives" },
    { label: "Service", note: "what happens" },
    { label: "Output" },
  ]}
/>

## Stack
## Outcome
```

Components you can use in MDX: `<Diagram>` (a vertical flow diagram drawn as SVG) and `<Callout tone="info|warn">`. To link a changelog entry to the case study, set `caseStudy: "my-project"` on it in `content/experience.ts`.

## The pipeline intro

`src/components/pipeline.tsx`. The server renders the finished log, so the page reads fine with JavaScript off. Before first paint, a small inline script sets `<html data-intro="pending">` when the intro should play. CSS hides the parts that get revealed, and the client component plays the animation (about 3.3s) and then removes the attribute.

- Plays once per browser session (`sessionStorage`, key `ep:deployed`).
- Any key or click skips to the end. `↻ redeploy` replays it.
- With `prefers-reduced-motion: reduce` it never animates and the redeploy control is hidden.
- The name, tagline and bio stay faintly visible while it plays, so they still count as the page's LCP.

## Deploying

Import the repo in Vercel; no environment variables are needed. Point the `ericpierpont.com` DNS at Vercel, and update `url` in `site.config.ts` if the domain changes. Canonical URLs, OG images, RSS and the sitemap all use it.

## License

TODO: add a LICENSE file for the code. Written content: © Eric Pierpont. The OG image bundles JetBrains Mono (`assets/`, SIL Open Font License).
