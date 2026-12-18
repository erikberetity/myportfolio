// Selected Work. Each project is plain data — see PORTFOLIO_GUIDE.md ("How to add new projects").
//
// status:
//   'published' — shown on the live site
//   'draft'     — shown only in local development (npm start), never in a production build
// Only publish work the client has approved for display.

import ffDesktop800Avif from '../assets/img/fifty-felon-after-desktop-800.avif';
import ffDesktop800Webp from '../assets/img/fifty-felon-after-desktop-800.webp';
import ffDesktop1440Avif from '../assets/img/fifty-felon-after-desktop-1440.avif';
import ffDesktop1440Webp from '../assets/img/fifty-felon-after-desktop-1440.webp';
import ffBefore800Avif from '../assets/img/fifty-felon-before-desktop-800.avif';
import ffBefore800Webp from '../assets/img/fifty-felon-before-desktop-800.webp';
import ffBefore1440Avif from '../assets/img/fifty-felon-before-desktop-1440.avif';
import ffBefore1440Webp from '../assets/img/fifty-felon-before-desktop-1440.webp';
import ffMobileAvif from '../assets/img/fifty-felon-after-mobile-390.avif';
import ffMobileWebp from '../assets/img/fifty-felon-after-mobile-390.webp';

export interface ResponsiveImage {
  avif: string; // srcset
  webp: string; // srcset
  fallback: string;
  width: number;
  height: number;
  alt: string;
}

export interface Project {
  slug: string;
  status: 'published' | 'draft';
  title: string;
  client: string;
  industry: string;
  location?: string;
  year: string;
  /** Shown as a small label, e.g. "Live" or "Preview — launching soon". */
  publication: string;
  summary: string;
  services: string[];
  stack: string[];
  url?: string;
  urlLabel?: string;
  images: {
    desktop: ResponsiveImage;
    mobile?: ResponsiveImage;
    /** Previous website, for the before/after comparison. Same aspect ratio as `desktop`. */
    before?: ResponsiveImage;
  };
  caseStudy?: { heading: string; body: string }[];
}

export const projects: Project[] = [
  {
    slug: 'fifty-felon-tattoo',
    status: 'published', // approved by the studio
    title: 'Fifty Felon Tattoo',
    client: 'Fifty Felon Tattoo',
    industry: 'Tattoo studio',
    location: 'Cologne, Germany',
    year: '2026',
    publication: 'Preview — launching soon',
    summary:
      'A full redesign for a nine-artist tattoo studio in Cologne’s Südstadt — built to put the studio’s attitude, its artists and their work first, and to make booking a session effortless.',
    services: ['Website redesign', 'UI/UX design', 'Web development'],
    stack: ['Next.js', 'React', 'Vercel'],
    url: 'https://ff-tattoo-website.vercel.app/',
    urlLabel: 'View the preview',
    images: {
      desktop: {
        avif: `${ffDesktop800Avif} 800w, ${ffDesktop1440Avif} 1440w`,
        webp: `${ffDesktop800Webp} 800w, ${ffDesktop1440Webp} 1440w`,
        fallback: ffDesktop1440Webp,
        width: 1440,
        height: 870,
        alt: 'Fifty Felon Tattoo homepage: the headline “Gegen die Industrialisierung des Tätowierens.” over a photo of an artist at work.',
      },
      mobile: {
        avif: `${ffMobileAvif} 390w`,
        webp: `${ffMobileWebp} 390w`,
        fallback: ffMobileWebp,
        width: 390,
        height: 822,
        alt: 'The Fifty Felon homepage on a phone, with call, WhatsApp and booking buttons fixed to the bottom of the screen.',
      },
      before: {
        avif: `${ffBefore800Avif} 800w, ${ffBefore1440Avif} 1440w`,
        webp: `${ffBefore800Webp} 800w, ${ffBefore1440Webp} 1440w`,
        fallback: ffBefore1440Webp,
        width: 1440,
        height: 870,
        alt: 'The studio’s previous homepage: a long text headline and a booking button on a plain black background.',
      },
    },
    caseStudy: [
      {
        heading: 'The studio',
        body: 'Fifty Felon is a tattoo studio in Cologne’s Südstadt with nine resident artists, working across styles from Traditional and Black & Grey to Fineline, Blackwork and Lettering.',
      },
      {
        heading: 'Where it started',
        body: 'The previous site opened with a long, generic headline and a booking button. The studio’s character, its artists and their work were hard to find.',
      },
      {
        heading: 'What I built',
        body: 'A German-language site that leads with the studio’s attitude and its work: a gallery, profiles for all nine artists, a guide to styles, a three-step booking explainer, an FAQ and a magazine. Booking stays simple — WhatsApp, Instagram or a phone call — with an always-visible action bar on mobile.',
      },
      {
        heading: 'Status',
        body: 'The new site is in preview while the studio reviews its content, images and legal texts before launch.',
      },
    ],
  },
];

/** Projects visible in the current build. Drafts only appear during local development. */
export const visibleProjects = projects.filter(
  (p) => p.status === 'published' || process.env.NODE_ENV === 'development'
);
