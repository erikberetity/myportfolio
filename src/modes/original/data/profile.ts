// Single source of truth for personal details shown across the site.
// Leave a value as '' to hide it (e.g. a social link you don't want shown).

export const profile = {
  firstName: 'Erik',
  lastName: 'Beretity',
  title: 'IT Engineer',
  email: 'bereticerik@gmail.com',
  location: 'Budapest, Hungary',

  links: {
    linkedin: 'https://www.linkedin.com/in/erik-beretity-a37968162',
    github: 'https://github.com/erikberetity',
    instagram: 'https://www.instagram.com/beretityerik/',
  },

  // Path to your CV inside /public (e.g. '/Erik_Beretity_CV.pdf'), or '' to hide the button.
  resumeUrl: '',

  // Formspree form ID (the part after https://formspree.io/f/). When empty, the
  // contact form falls back to opening the visitor's email app with the message pre-filled.
  formspreeId: '',
};

export const fullName = `${profile.firstName} ${profile.lastName}`;
