// Everything that changes from client to client and is not a sentence. The sentences are in src/copy/.
// TODO marks what is still unknown. `npm run check:launch` refuses to launch while one is left.
export default {
  // True while the site is being made: search engines stay out, and /directions/ shows the three looks.
  draft: true,
  domain: 'example.com', // TODO: the client's domain
  theme: 'a', // Chosen in step 2 of docs/PLAYBOOK.md. Then delete the other files in src/styles/themes/.

  // The first language is the main one, at "/". Remove a line to drop a language.
  languages: [
    { code: 'en', name: 'English', flag: '🇺🇸', dir: 'ltr', firstDay: 0 },
    { code: 'he', name: 'עברית', flag: '🇮🇱', dir: 'rtl', firstDay: 0 },
    { code: 'es', name: 'Español', flag: '🇪🇸', dir: 'ltr', firstDay: 1 },
  ],

  // The order on the page. Remove a name to drop a section.
  sections: ['about', 'offers', 'gallery', 'contact', 'social'],

  // An empty link hides its icon. `bar` lists the icons in the top bar, from left to right.
  social: { Instagram: '', YouTube: '', Facebook: '', Spotify: '' },
  bar: ['Instagram', 'YouTube', 'Facebook', 'Spotify'],

  // The page, the check and the email are all made from this list. Labels are in src/copy/ as "field.<name>".
  // Types: text, tel, email, date (our own calendar), long (several lines).
  fields: [
    { name: 'name', type: 'text', max: 100, required: true, autocomplete: 'name' },
    { name: 'phone', type: 'tel', max: 40, required: true, autocomplete: 'tel' },
    { name: 'email', type: 'email', max: 200, required: true, autocomplete: 'email' },
    { name: 'date', type: 'date', max: 10, required: true },
    { name: 'event', type: 'text', max: 100, required: true },
    { name: 'place', type: 'text', max: 200 },
    { name: 'note', type: 'long', max: 3000 },
  ],
  // The email's subject: these fields, in this order, with a comma between them. Empty ones stay out.
  subject: ['name', 'event', 'date', 'place'],

  requests: {
    to: 'owner@example.com', // TODO: the inbox that gets the requests. The client must confirm it in Cloudflare.
    timeZone: 'Asia/Jerusalem', // The client's own clock, for "Form sent" in the email.
  },
  privacyEmail: 'owner@example.com', // TODO: shown in public on the privacy page. Ask the client first.

  cloudflare: { accountId: 'TODO', name: 'website-framework' }, // The client's own account, not ours.
  credit: null, // Your own link in the footer, if the client agrees: { label: 'your-studio.com', href: 'https://your-studio.com' }
};
