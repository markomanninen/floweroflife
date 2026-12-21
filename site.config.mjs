// Site and book settings. The build reads everything it needs from here.

export const site = {
  title: 'Flower of Life Research',
  tagline: 'Two open research ebooks on the history and meaning of the Flower of Life symbol',
  author: 'Marko T. Manninen',
  // Public address of the deployed site, without a trailing slash.
  // Mail to this address is forwarded by Cloudflare Email Routing.
  contact: 'contact@flowerofliferesearch.com',
  url: process.env.SITE_URL || 'https://flowerofliferesearch.com',
  repo: 'https://github.com/markomanninen/floweroflife',
};

// The short film about the research. The front page shows it under the introduction.
export const film = {
  youtube: '_1GzGgwLb18',
  title: 'The Flower of Life, a 3,600-year-old pattern in a virtual museum',
  caption:
    'This film of 88 seconds follows the figure from the gold foils of Mycenae to a statue from Java. Its museum hall and its guide Claudia are generated for the film, and the exhibits in the hall are modelled on the real objects.',
};

export const books = [
  {
    slug: 'artifacts',
    dir: 'books/artifacts',
    title: 'Artifacts of the Flower of Life',
    short: 'Artifacts',
    description:
      'The essay presents the continuity of historical artifacts of the Flower of Life from 1600 BC to 1600 AD.',
    blurb:
      'The first book catalogues more than forty dated objects that carry the symbol, from Mycenaean gold foils of 1600 BC to Leonardo da Vinci’s notebooks, and it traces the geometry back to the Old Babylonian concave square called apsamikku.',
    published: '2015-12-12',
    publishedNote: 'First published as a blog post in 2014 and as a revised ebook in 2015',
    updated: '2016-01-12',
    pages: 68,
    isbn: '978-952-68480-0-6',
    numberedToc: true,
    // GitBook left the introduction of this book outside the chapter numbering.
    introLevel: 0,
    oldHosts: ['artifacts.flowerofliferesearch.com'],
    // Google moved the embedded map of the artifacts to a new address.
    replacements: [
      [
        'https://mapsengine.google.com/map/u/0/embed?mid=zbWecF_iw3HU.kwdoxVUPtuAo',
        'https://www.google.com/maps/d/embed?mid=1_T4KewniWhKJsjUSWMbBD3_OLU8',
      ],
    ],
    // Anchors that were mistyped in the source. The build links them to the right place.
    anchorFixes: { 'fig6.1.14': 'fig6.1.4' },
    academia: 'https://www.academia.edu/9644620/Artifacts_of_the_Flower_of_Life',
    researchgate: 'https://www.researchgate.net/publication/326589177_Artifacts_of_the_Flower_of_Life',
    source: 'https://github.com/markomanninen/artifactsofthefloweroflife',
  },
  {
    slug: 'creative',
    dir: 'books/creative',
    title: 'Creative Power of the Flower of Life',
    short: 'Creative Power',
    description: 'Complementary material to the Artifacts of the Flower of Life research document.',
    blurb:
      'The second book asks what the symbol meant to the people who drew it. It builds the figure step by step from a point, a line and a plane, and then follows its meaning through Hittite sun discs, the fleur-de-lis, the Tree of Life and the old water myths of the Near East.',
    published: '2016-07-27',
    publishedNote: 'Published as an ebook in 2016',
    updated: '2016-07-29',
    pages: 108,
    isbn: '978-952-68480-3-7',
    numberedToc: false,
    // In this book the introduction was chapter 1 in the figure numbering.
    introLevel: 1,
    oldHosts: ['creative.flowerofliferesearch.com'],
    // Anchors that were mistyped in the source. The build links them to the right place.
    anchorFixes: {
      classp: 'class-p',
      class1: 'class-1',
      class2: 'class-2',
      class3: 'class-3',
      'item-7': 'item-7-a-b-c',
      'oldest-reference-of-the-fol-pattern-so-far': 'oldest-reference-to-the-fol-pattern-so-far',
    },
    academia: 'https://www.academia.edu/26319739/Creative_power_of_the_Flower_of_Life',
    researchgate: 'https://www.researchgate.net/publication/326589316_Creative_power_of_the_Flower_of_Life',
    source: 'https://github.com/markomanninen/creativepowerofthefloweroflife',
  },
];

// Documents outside the two books. Each one gets its own page and a card on the front page.
export const documents = [
  {
    slug: 'update-2026',
    file: 'updates/2026.md',
    title: 'New findings and citations, 2026',
    label: 'New in 2026',
    blurb:
      'A review of what scholars and museums have published since the books came out. It covers changed museum records, new literature on the six-fold lattice, the Cownose pattern and the six-petal rosette, and the works that cite or use the books.',
    action: 'Read the update',
  },
];
