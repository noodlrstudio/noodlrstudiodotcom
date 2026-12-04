export const posts = [
  {
    number: 2,
    slug: 'spatial-audio-thawney-creative-code-jam',
    date: '2026-12-04',
    title: 'Playing noodlr through a 5.1.2 speaker rig',
    summary: 'At the Creative Code Jam in Bristol we ran noodlr through Thawney’s 5.1.2 speaker system. It needed discrete outputs, a room plan, a sub feed and movement on the Space clock.',
    topic: 'Spatial audio'
  },
  {
    number: 1,
    slug: 'audio-routing-before-and-after',
    date: '2026-11-16',
    title: 'How noodlr reconnects one audio cable',
    summary: 'In a 128-route test, changing one audio cable took 256 connection calls before the routing update and two after it.',
    topic: 'Audio engineering'
  }
];

export const formatDate = (/** @type {string} */ date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
