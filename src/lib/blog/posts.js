// Unlisted posts are built and reachable by their URL, but stay off the
// Devlog index and out of search engines. Share the link directly.
export const posts = [
  {
    number: 3,
    slug: 'jamuary-public-spaces',
    date: '2027-01-01',
    title: 'Jamuary: 31 jams in one noodlr Space',
    summary: 'We’re making a jam every day in January. The whole month is in one public Space that you can open, clone and play along with.',
    topic: 'Jamuary 2027'
  },
  {
    slug: 'noodlr-spatial-quest-3-concepts',
    date: '2026-12-04',
    title: 'Ten ideas for noodlr in mixed reality',
    summary: 'We built twelve prototypes of the noodlr canvas for Meta Quest 3, each played with hands or controllers. These are the ten we like best, captured in the headset.',
    topic: 'Spatial prototypes',
    unlisted: true
  },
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

export const listedPosts = posts.filter((post) => !post.unlisted);

export const formatDate = (/** @type {string} */ date) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
