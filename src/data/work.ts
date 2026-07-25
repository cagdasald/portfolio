/**
 * Selected work.
 *
 * Content lives here, markup lives in Work.astro. To edit a case study
 * you never have to open a component.
 *
 * `keys` maps each paragraph to its entry in src/i18n/tr.ts.
 * `shots.src` is null until a real screenshot is dropped into /public.
 */

export interface Shot {
  src: string | null;
  alt: string;
  tall?: boolean;
}

export interface WorkItem {
  num: string;
  title: string;
  href?: string;
  hrefLabel?: string;
  tag?: string;
  tagKey?: string;
  lede: string;
  approach: string;
  result: string;
  stack: string[];
  shots: Shot[];
  /** flip the image to the left on wide screens */
  reversed?: boolean;
  keys: { lede: string; approach: string; result: string };
}

export const WORK: WorkItem[] = [
  {
    num: '01',
    title: 'Voila',
    href: 'https://heyvoila.io/',
    hrefLabel: 'heyvoila.io',
    lede: 'Multi-courier shipping for merchants: 150+ carrier integrations reachable from one dashboard, with onboarding complex enough to lose people before their first label was printed.',
    approach:
      'Rebuilt courier onboarding as a resumable, stepped flow on top of a shared component library, then pulled both portals onto one design system inside the monorepo so a fix in one product landed in the other.',
    result:
      'A full UI modernization delivered end to end — onboarding, order flows and real-time tracking dashboards — with a visual language the team can extend without me.',
    stack: ['React', 'Next', 'TypeScript', 'Monorepo', 'Design system'],
    shots: [{ src: null, alt: 'Voila dashboard screenshot' }],
    keys: { lede: 'c1p', approach: 'c1a', result: 'c1r' },
  },
  {
    num: '02',
    title: 'Neuro',
    href: 'https://heyneuro.io/',
    hrefLabel: 'heyneuro.io',
    reversed: true,
    lede: 'Multi-channel eCommerce operations, where a single order can arrive from any marketplace and has to look the same everywhere it is handled.',
    approach:
      'Rebuilt the portal in Vue/Nuxt against the same design system as Voila: shared table, filter and state primitives instead of per-screen components, tuned for long lists and frequent updates.',
    result:
      'Two products, two frameworks, one interface language — and a review cycle where designers, backend and QA argue about the feature rather than the markup.',
    stack: ['Vue', 'Nuxt', 'REST', 'CI/CD'],
    shots: [{ src: null, alt: 'Neuro screenshot' }],
    keys: { lede: 'c2p', approach: 'c2a', result: 'c2r' },
  },
  {
    num: '03',
    title: 'Bringo',
    tag: 'Last-mile delivery',
    tagKey: 'c3tag',
    lede: 'A grocery delivery platform with three retail chains and a fleet of ~500 couriers. Nobody owned the frontend or the mobile layer, so I did — portal, courier app, live routing.',
    approach:
      'Built a cross-platform React Native courier app with GPS tracking, push notifications and route optimisation, plus an operations portal with live Google Maps routing and Firebase realtime sync. Led one developer and a junior PM through it.',
    result:
      '~500 couriers working from software I owned end to end, and dispatchers watching every order move on one screen instead of calling to ask.',
    stack: ['React Native', 'Firebase', 'Maps API', 'Supabase'],
    shots: [
      { src: null, alt: 'Courier app screen', tall: true },
      { src: null, alt: 'Ops portal screen', tall: true },
    ],
    keys: { lede: 'c3p', approach: 'c3a', result: 'c3r' },
  },
];
