/**
 * Facts about the site owner, in one place.
 * Every component reads from here — never hardcode an email or a link.
 */
export const SITE = {
  name: 'Cagdas Aldogan',
  role: 'Software Engineer',
  location: 'Istanbul, TR',
  url: 'https://cagdasaldogan.com',

  title: 'Cagdas Aldogan · Frontend Engineer',
  description:
    'Frontend engineer in Istanbul. Five years building interfaces for systems that run in real time: a courier app used by around 500 couriers, more than 100 screens migrated from Vue 2 to React, and over 50 AI features shipped in product.',

  email: 'cagdas.aldogan00@gmail.com',
  phone: '+90 534 678 5845',
  phoneHref: '+905346785845',

  github: 'https://github.com/cagdasald',
  githubHandle: 'cagdasald',
  linkedin: 'https://linkedin.com/in/cagdas-aldogan/',
  linkedinHandle: 'cagdas-aldogan',

  cv: '/CagdasAldogan-CV.pdf',
} as const;
