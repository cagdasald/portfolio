/**
 * Facts about the site owner, in one place.
 * Every component reads from here — never hardcode an email or a link.
 */
export const SITE = {
  name: 'Cagdas Aldogan',
  role: 'Software Engineer',
  location: 'Istanbul, TR',
  url: 'https://cagdasaldogan.com',

  title: 'Cagdas Aldogan — Software Engineer',
  description:
    'Software engineer in Istanbul. Five years of production frontend across logistics and eCommerce: a 500-courier fleet moving in real time, a shipping portal with 150+ carrier integrations, one design system holding two SaaS products together.',

  email: 'cagdas.aldogan00@gmail.com',
  phone: '+90 534 678 5845',
  phoneHref: '+905346785845',

  github: 'https://github.com/cagdasald',
  githubHandle: 'cagdasald',
  linkedin: 'https://linkedin.com/in/cagdas-aldogan/',
  linkedinHandle: 'cagdas-aldogan',

  cv: '/CagdasAldogan-CV.pdf',
} as const;
