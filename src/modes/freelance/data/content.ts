// Copy for the About, What I do and Contact sections.
import type { ResponsiveImage } from './projects';

export const about = {
  title: 'Hey, I’m Erik.',
  lead: 'I’m originally from Serbia and currently based in Szeged, Hungary.',
  paragraphs: [
    'During the day, I work as an IT engineer. Outside of that, I take on a handful of web design and development projects each year, working directly with people and businesses whose ideas I find interesting.',
    'I enjoy the process of taking something that already exists and giving it a completely new life.',
    'Outside of work, you’ll usually find me playing tennis, climbing or planning my next trip.',
  ],
};

/**
 * Personal photos for the About section (travel, tennis, climbing,
 * everyday life, behind the scenes). Real photos only — no stock, no AI.
 * The photo collection appears automatically once this list has items.
 *
 * Example:
 *   import tennisAvif from '../assets/img/about-tennis-800.avif';
 *   ...
 *   { image: { avif, webp, fallback, width, height, alt: 'Erik on a clay court' }, caption: 'Tennis, Szeged' }
 */
export interface AboutPhoto {
  image: ResponsiveImage;
  caption: string;
}
export const aboutPhotos: AboutPhoto[] = [];

export const services = [
  {
    title: 'Website redesign',
    text: 'Your site looks dated, loads slowly or is hard to use on a phone. I rebuild it so it looks like the business you are today — and makes it easy for customers to get in touch.',
  },
  {
    title: 'Design & development',
    text: 'A new website designed around your business and built properly from scratch: fast, mobile-friendly and simple to update. No templates, nothing you don’t need.',
  },
  {
    title: 'Ongoing support',
    text: 'After launch I stay around for updates, fixes and small improvements, so your site keeps working while you focus on running the business.',
  },
];

/** The approach paragraph; the stages are highlighted in the layout. */
export const approach = {
  before: 'You’ll work directly with me throughout the entire project — from ',
  stages: ['the first conversation', 'initial design', 'development', 'launch', 'everything that follows'],
  after: '. No account managers, no hand-offs.',
};

export const contact = {
  title: ['Let’s build', 'something.'],
  text: 'Tell me a little about your business, your ideas, or simply say hello. I’d love to hear from you.',
};
