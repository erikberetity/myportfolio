// Personal details for the freelance site. Edit here — every component reads from this file.

export const site = {
  name: 'Erik Beretity',
  firstName: 'Erik',
  role: 'IT engineer & independent web developer',
  location: 'Szeged, Hungary',
  coordinates: '46.25° N — 20.14° E',
  url: 'https://www.beretityerik.com',

  // Current verified address. Switch to 'hello@beretityerik.com' once that mailbox works.
  email: 'bereticerik@gmail.com',

  availability: {
    show: true,
    text: 'Available for selected freelance projects',
  },

  // Leave a URL as '' to hide that link everywhere.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/erik-beretity-a37968162' },
    { label: 'Instagram', url: 'https://www.instagram.com/beretityerik/' },
    { label: 'GitHub', url: 'https://github.com/erikberetity' },
  ].filter((s) => s.url),
};
