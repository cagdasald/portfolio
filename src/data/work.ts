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
    lede: 'A shipping product for merchants. From one dashboard a user can work with more than 150 carriers.',
    approach:
      'I redesigned the entire product, more than 100 screens in total. During that work I built over 50 AI features and placed them inside the filters, the reports and the chat.',
    result:
      'Every screen in the product now uses the same design. Users reach the AI features from the screen they are already working on, rather than from a separate menu.',
    stack: ['React', 'Next', 'TypeScript', 'Monorepo', 'Design system', 'LLM features'],
    shots: [{ src: '/voila-dashboard.png', alt: 'Voila shipping dashboard' }],
    keys: { lede: 'c1p', approach: 'c1a', result: 'c1r' },
  },
  {
    num: '02',
    title: 'Neuro',
    href: 'https://heyneuro.io/',
    hrefLabel: 'heyneuro.io',
    tag: 'Migration in progress',
    tagKey: 'c2tag',
    reversed: true,
    lede: 'A multi-channel eCommerce portal. Orders come in from different marketplaces, but they are all handled on the same screens.',
    approach:
      'Vue 2 and Nuxt reached end of life, so we had to move the product. I am rebuilding it from scratch in a new repository with React and Next.js. Rather than porting each screen as it is and redesigning it later, I redesign it during the move, so we do not do the same work twice.',
    result:
      'I have migrated more than 100 screens so far. Every migrated screen went live on the new stack and the new design at the same time. I am still working through the rest.',
    stack: ['Vue 2', 'Nuxt', 'React', 'Next', 'TypeScript', 'Migration'],
    shots: [{ src: '/neuro.png', alt: 'Neuro order management screen' }],
    keys: { lede: 'c2p', approach: 'c2a', result: 'c2r' },
  },
  {
    num: '03',
    title: 'Bringo',
    tag: 'Last-mile delivery',
    tagKey: 'c3tag',
    lede: 'A grocery delivery platform running three retail chains and around 500 couriers. I was the only person responsible for the frontend and the mobile layer.',
    approach:
      'I wrote the courier app in React Native. It had GPS tracking, real-time order updates, push notifications and route optimisation. I also built the operations portal, using live Google Maps routing and Firebase sync. I led one developer and a junior PM through the work.',
    result:
      'Around 500 couriers used the app every day. The dispatch team followed every order from a single screen.',
    stack: ['React Native', 'Firebase', 'Maps API', 'Supabase'],
    shots: [
      { src: '/bringo-app.png', alt: 'Bringo courier app', tall: true },
      { src: '/bringo-portal.png', alt: 'Bringo operations portal', tall: true },
    ],
    keys: { lede: 'c3p', approach: 'c3a', result: 'c3r' },
  },
];
