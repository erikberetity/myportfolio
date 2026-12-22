// Personal details for the freelance site. Edit here — every component reads from this file.

export const site = {
  name: 'Erik Beretity',
  nameLatin: ['Erik', 'Beretity'],
  nameCyrillic: ['Ерик', 'Беретић'], // Serbian Cyrillic, shown on hover / with the script toggle
  /** Hero line; each sentence starts on its own line. */
  role: ['IT Engineer.', 'Web developer on the side.'],
  location: 'Based in Hungary',
  reach: 'Working worldwide',
  intro: 'I build distinctive websites for people who care about what they do.',
  url: 'https://www.beretityerik.com',

  // Current verified address. Switch to 'hello@beretityerik.com' once that mailbox works.
  email: 'bereticerik@gmail.com',

  /** Show the Selected Work section (Fifty Felon). Hidden for now; the Playground sits there instead. */
  showWork: false,
  availability: {
    show: true,
    text: 'Available for selected projects',
  },

  // Leave a URL as '' to hide that link everywhere.
  socials: [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/erik-beretity-a37968162' },
    { label: 'Instagram', url: 'https://www.instagram.com/beretityerik/' },
    { label: 'GitHub', url: 'https://github.com/erikberetity' },
  ].filter((s) => s.url),
};
