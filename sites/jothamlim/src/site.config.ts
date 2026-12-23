// jothamlim.com: what the garden needs to know about the site (the shape is
// garden/lib/site.ts), and the site's own settings.
import type { SiteConfig } from '@garden/lib/site.ts';

export const site = {
  name: 'Jotham Lim',
  url: 'https://jothamlim.com',
  locale: 'en_MY',
  lang: 'en',
  logo: '/media/profile-400.jpg',
  favicon: '/favicon.svg',
  // The business line, as cothinking.com.my's footer has it (its src/lib/contact.ts): keep the two in step.
  footerText:
    'Thinkers Collective Enterprise (trading as CoThinking), Petaling Jaya, Selangor · SSM 202503229808 (PG0575749-P) · WhatsApp: 017-642 1337',
  collections: {
    pages: { title: 'Pages', order: 'order' },
    essays: { title: 'Essays', landing: 'essays', article: true, feed: true, order: 'date', graphColour: 1 },
    notes: {
      title: 'Notes',
      landing: 'notes',
      article: true,
      feed: true,
      order: 'date',
      explorer: 'by-type',
      types: { text: 'Text', photo: 'Photo' },
      graphColour: 2,
    },
    // The portfolio: /projects shows these categories in this order, with the journalism after the videos.
    projects: {
      title: 'Projects',
      landing: 'projects',
      article: true,
      order: 'date',
      explorer: 'by-category',
      categories: {
        campaigns: 'Campaigns',
        websites: 'Websites',
        videos: 'Videos',
        'marketing-systems': 'Marketing systems',
        'open-source': 'Open source and tools',
      },
      graphColour: 4,
    },
    publications: {
      title: 'Publications',
      landing: 'publications',
      article: true,
      order: 'date',
      explorer: 'by-year',
      graphColour: 3,
    },
  },
  navigation: {
    explorer: [
      { title: '🏠 Home', entry: 'pages/home' },
      { title: 'About me', children: [{ entry: 'pages/career' }, { entry: 'pages/cv' }, { entry: 'pages/sports' }] },
      { entry: 'pages/essays' },
      { entry: 'pages/notes' },
      { entry: 'pages/projects' },
      { entry: 'pages/publications' },
    ],
    header: [
      { title: 'Portfolio', url: '/projects' },
      { title: 'Work with me', url: 'https://cothinking.com.my' },
    ],
    footer: [],
  },
  // The old site's addresses and where they go (Astro writes each as a meta-refresh page; the
  // content check confirms each target exists). /blog/{slug} is src/pages/blog/[slug].astro.
  redirects: {
    '/about': '/',
    '/connect': '/',
    '/cothinking': 'https://cothinking.com.my',
    '/projects/ultimate-circle': 'https://cothinking.com.my/work/ultimate-circle',
    '/web-development': '/projects',
    // Notes that became essays.
    '/notes/changing-jobs-for-the-eighth-time': '/essays/changing-jobs-for-the-eighth-time',
    '/notes/omnifocus-is-not-a-todo-app-its-a-can-do-app': '/essays/omnifocus-is-not-a-todo-app-its-a-can-do-app',
    '/notes/the-most-correct-stance-on-ai': '/essays/the-most-correct-stance-on-ai',
    '/notes/writing-shorter': '/essays/writing-shorter',
  },
  otherSite: { name: 'CoThinking', url: 'https://cothinking.com.my' },
  seo: {
    defaultDescription:
      "Hi! I'm Jotham, Head of Global Marketing at Moojing, a certified career coach, and I run CoThinking, my web, IT and marketing practice. I write about marketing, tech and work.",
    publisher: {
      type: 'Person',
      alternateName: ['Jotham Lim Ee Chen'],
      jobTitle: 'Head of Global Marketing',
      worksFor: [{ name: 'Moojing', url: 'https://moojing-global.com' }],
      sameAs: ['https://linkedin.com/in/jothamlec', 'https://github.com/Jotham-LEC'],
    },
  },
  marketing: { gtmId: 'GTM-M5NLR7CX' },
} satisfies SiteConfig;

/** A publication's `outlet`, handle → label. */
export const outlets = {
  'the-edge': 'The Edge',
  'property-insight': 'Property Insight',
  'entrepreneur-insight': 'Entrepreneur Insight',
  report: 'Report',
  'press-mentions': 'Press Mentions',
};
