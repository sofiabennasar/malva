// All English text on the site. lib/i18n/es.ts must have the same keys.
export const en = {
  nav: {
    home: 'Home',
    collections: 'Collections',
    journal: 'Journal',
    theJournal: 'The Journal',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
  },
  // Search results and link previews.
  meta: {
    description: 'Singular, handmade objects sourced directly from artisan communities across Argentina.',
  },
  footer: {
    email: 'Email',
    madeIn: 'Made in Argentina',
    rights: '© 2026 estudio malva. All rights reserved.',
  },
  home: {
    intro: 'We source singular, handmade objects directly from artisan communities across Argentina. Each piece is selected for its origin, materiality, and craftsmanship, creating thoughtful collections with transparent sourcing and cultural integrity.',
    seeCollection: '[SEE COLLECTION]',
    rawTitle: 'Raw textures. Modern spaces.',
    rawText: 'Discover a new generation of artisans transforming recycled plastic through time-honored techniques and redefining the possibilities of traditional design.',
    firstEditions: 'Our first editions are currently in development. We are exploring the structural qualities of native fibers, clay, and traditional craft, refining each collection for contemporary environments.',
    comingSoon: '[COMING SOON]',
    theJournal: '[THE JOURNAL]',
    directTitle: 'Direct Alliance',
    directText: 'We work directly with the artisans, workshops, and families behind every object, creating transparent relationships beyond traditional supply chains.',
    fairTitle: 'Fair Exchange',
    fairText: 'Makers set the value of their own work, ensuring direct and equitable compensation that honors their skill, time, and craftsmanship.',
    livingTitle: 'Living Craft',
    livingText: 'We support techniques and knowledge at risk of disappearing, bringing traditional craft into contemporary spaces so it can continue to evolve and remain part of everyday life.',
    alt: {
      featured: 'Featured textiles',
      collection: 'Collection',
      rawTextures: 'Raw textures',
      firstEditions: 'First editions',
      craftCollection: 'Craft collection',
      column1: 'Column 3 image 1',
      journal: 'Journal',
      column3: 'Column 3 image 3',
    },
  },
  newsletter: {
    title: 'Be the first to know!',
    name: 'Name',
    email: 'Email',
    subscribe: 'Subscribe',
    error: 'Failed to save signup. Please try again.',
  },
  journal: {
    founded: 'Founded by Mora and Sofia, two Argentinian creatives building a direct bridge between Buenos Aires and Los Angeles, we work closely with independent makers to uncover exceptional materials, traditional techniques, and timeless forms.',
    result: 'The result is a curated collection of pieces that honor their origins while feeling at home in contemporary spaces.',
    impact: "By creating direct opportunities for artisans and bringing their work to new audiences, we help strengthen the local economies that sustain these practices. These techniques are part of Argentina's living cultural story, and sharing them beyond their place of origin allows that knowledge to remain visible, valued, and in motion.",
    alt: {
      studio: 'Studio workspace',
      loom: 'Artisan at loom',
      work: 'Artisan work',
      fibers: 'Dyed fibers',
    },
  },
  contact: {
    name: 'Name',
    email: 'Email',
    product: 'Product',
    message: 'Message',
    send: '[SEND]',
    sending: '[SENDING]',
    thanks: "Thank you for reaching out. We'll be in touch soon.",
    error: 'Failed to send message. Please try again.',
    alt: 'Fibers',
  },
  collections: {
    title: 'COLLECTIONS',
  },
  initialEdition: {
    title: 'INITIAL EDITION',
    intro: 'A collection of one-of-a-kind samples developed to explore the materials, techniques, and creative possibilities of the artisans we work with. Together, these pieces mark the beginning of the collections to come.',
  },
  product: {
    inquire: '[Inquire]',
    material: 'Material',
    size: 'Size',
    madeBy: 'Made by',
    care: 'Care & Maintenance',
    close: 'Close',
  },
};

// The shape every language must follow: same keys, any text.
type Widen<T> = { [K in keyof T]: T[K] extends string ? string : Widen<T[K]> };
export type Dictionary = Widen<typeof en>;
