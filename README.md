# cagdasaldogan.com

Personal site and writing archive for Çağdaş Aldoğan — software engineer,
Istanbul. Single page, dark, bilingual, with a live route-optimisation demo
built from the routing problem behind a 500-courier delivery fleet.

**Live:** https://cagdasaldogan.com · **Stack:** Astro 5 · TypeScript · MDX

The whole page is 27 KB and ships no external JavaScript file.

---

## Why Astro

This is content with two interactive spots, not an application. Astro renders
everything to static HTML at build time and sends no framework runtime to the
browser. The only scripts on the page are the scroll-reveal observer, the
language toggle and the route solver — a few kilobytes, inlined rather than
fetched.

The same page in Next.js would ship a React runtime to render text that never
changes. Astro would be the wrong pick if most of the screen reacted to user
state — a dashboard, an editor — because its interactive islands do not share
state with each other. It is the right pick here.

## Layout

```
src/
  pages/
    index.astro            single page, composed from components/
    writing/               blog list and post pages
    rss.xml.ts             feed endpoint
    404.astro
  components/              one file per section of the page
  content/writing/         posts as .mdx
  content.config.ts        post schema, validated at build time
  data/                    case studies and timeline, kept out of markup
  i18n/tr.ts               Turkish strings
  styles/global.css        design tokens: every colour and size
  layouts/Base.astro       head, meta, fonts, scroll reveal
public/                    images, CV, favicon — served from /
```

## Running it

```bash
npm install
npm run dev        # localhost:4321
npm run build      # → dist/
npm run preview    # serve the built output
npm run check      # type-check .astro and .ts
```

## Writing a post

```bash
cp src/content/writing/template.mdx src/content/writing/my-post.mdx
```

Fill in the frontmatter and set `draft: false` when it is ready. Drafts render
on localhost and are stripped from the production build.

Frontmatter is validated against a Zod schema in `content.config.ts`. A missing
title, a malformed date or an over-long description fails the build and names
the file, so a broken post cannot be deployed.

## Adding screenshots

Drop the image into `public/` and point the case study at it:

```ts
// src/data/work.ts
shots: [{ src: '/voila-dashboard.png', alt: 'Voila dashboard' }],
```

Anything in `public/` is served from the root, so `public/voila-dashboard.png`
becomes `/voila-dashboard.png`. While `src` is `null` the slot renders a
labelled placeholder instead.

## Decisions worth knowing

**English is authored in the HTML; Turkish is swapped in by script.** Search
engines and link previews read the markup, so they get real English rather than
an empty shell, and the page stays readable with JavaScript disabled. Turkish
lives in `src/i18n/tr.ts`, keyed by `data-i18n` attributes, and the choice
persists to `localStorage`. Each Turkish line is written to sound native rather
than translated.

**Design values live in one file.** Every colour, typeface and spacing value
from the mockup is a CSS custom property in `global.css`. Components read those
variables; none of them hardcode a hex value. A palette change is a one-file
edit.

**The route demo is greedy on purpose.** It solves with nearest neighbour,
which lands roughly 25% above optimal. The optimal answer is the travelling
salesman problem — twenty stops is sixty quadrillion routes — so optimal is not
on the menu at all. A dispatcher waiting on a screen is better served by an
instant route than by a perfect one that never arrives.

Solving is O(n²), so it runs only when the stops change. The 620 ms courier
animation moves a single circle and touches nothing else; putting the solver on
that timer would stall the page as soon as the stop count grew.

## Not done yet

- Product screenshots are placeholders, pending clearance for the Voila and
  Neuro shots
- The notes list is hardcoded until the first post ships
- Astro 7 is out; this is on 5, and the upgrade is its own step
