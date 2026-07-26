/** Career timeline. Newest first. */
export interface PathEntry {
  period: string;
  role: string;
  org: string;
  note: string;
  /** key in src/i18n/tr.ts */
  key: string;
  /** only where the org line itself needs translating */
  orgKey?: string;
  current?: boolean;
}

export const PATH: PathEntry[] = [
  {
    period: '2025 → NOW',
    role: 'Frontend Engineer',
    org: 'The Despatch Company · Remote, UK',
    note: 'React and Vue products in a shared monorepo; led the interface rebuild of both SaaS portals.',
    key: 't1',
    current: true,
  },
  {
    period: '2023 → 2025',
    role: 'Frontend & Mobile Engineer',
    org: 'Bringo · Remote, TR',
    note: 'Owned the frontend and mobile layer end to end; led one developer and a junior PM.',
    key: 't2',
  },
  {
    period: '2023',
    role: 'Fullstack Engineer',
    org: 'Self-employed · Istanbul, TR',
    orgKey: 'orgSelf',
    note: 'We built an image-analysis mobile app together, and it was accepted into the pre-incubation programme at YTU Teknopark.',
    key: 't3',
  },
  {
    period: '2021 → 2023',
    role: 'Frontend Engineer',
    org: 'Solid-ICT · Remote, TR',
    note: 'React, Redux and TypeScript architecture; Angular and Next.js work, plus interactive web game features.',
    key: 't4',
  },
  {
    period: '2021',
    role: 'Intern',
    org: 'BukyTalk · Istanbul, TR',
    note: 'First production code I ever shipped: PHP backend work on live projects.',
    key: 't5',
  },
];

/** How I work, in four sentences. */
export interface Principle {
  num: string;
  title: string;
  body: string;
  titleKey: string;
  bodyKey: string;
}

export const PRINCIPLES: Principle[] = [
  {
    num: '01',
    title: 'Systems, not screens',
    body: 'If I write a component twice, I have written it once too many. A design system is how a small team ships like a big one.',
    titleKey: 'p1t',
    bodyKey: 'p1b',
  },
  {
    num: '02',
    title: 'Performance is a feature',
    body: 'People judge software by whether the list moves when they scroll it. I measure before I redesign.',
    titleKey: 'p2t',
    bodyKey: 'p2b',
  },
  {
    num: '03',
    title: 'Own the gap',
    body: 'Most bugs come from the space between design, backend and QA. I work in that space on purpose.',
    titleKey: 'p3t',
    bodyKey: 'p3b',
  },
  {
    num: '04',
    title: 'Ship, then sharpen',
    body: 'A flow in production teaches more than a perfect prototype. I go from design to deploy without a handoff meeting.',
    titleKey: 'p4t',
    bodyKey: 'p4b',
  },
];
