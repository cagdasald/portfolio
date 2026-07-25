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
    lede: 'Multi-carrier shipping for merchants: 150+ integrations behind one dashboard, and an onboarding flow complex enough to lose people before they printed a single label.',
    approach:
      'Rebuilt onboarding as a stepped flow you can leave and come back to, on top of a shared component library. Then pulled both portals onto one design system in the monorepo, so a fix in one product landed in the other for free.',
    result:
      'The whole interface modernised end to end — onboarding, order flows, live tracking — and a visual language the team can keep extending without me in the room.',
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
    lede: 'Multi-channel eCommerce operations: an order can arrive from any marketplace, and it has to look the same on every screen that handles it.',
    approach:
      'Rebuilt the portal in Vue and Nuxt against the same design system as Voila — shared table, filter and state primitives instead of a component per screen, tuned for long lists that update constantly.',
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
    lede: 'A grocery delivery platform running three retail chains and a fleet of ~500 couriers. Nobody owned the frontend or the mobile layer, so I did — portal, courier app, live routing.',
    approach:
      'Built the courier app in React Native: GPS tracking, push notifications, route optimisation. Next to it, an operations portal with live Google Maps routing and Firebase realtime sync. Led one developer and a junior PM through the work.',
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
