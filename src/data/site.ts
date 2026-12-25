/**
 * Site-wide settings. Change copy and links here, not in components.
 */
export const site = {
  name: "Ben's Planet",
  url: 'https://bens-planet.com',
  tagline: 'Physics, science, and beyond',
  description:
    'Notes on physics and beyond, from my own research and the literature: chaos, quantum many-body physics, magnetism and machine learning.',
  // Homepage hero
  hero: {
    headline: ['Notes on physics', 'and beyond'],
    lede: 'From my own research and the literature: chaos, quantum many-body physics, magnetism and machine learning.',
    image: '/visuals/milky-way-panorama.jpg',
  },
  // Default social preview image for pages without their own.
  ogImage: '/visuals/milky-way-teal.jpg',
  author: {
    name: 'Benjamin Wolba',
    url: 'https://benjaminwolba.com/',
    scholar: 'https://scholar.google.com/citations?user=TBwv2qcAAAAJ',
  },
  social: [
    { label: 'Website', href: 'https://benjaminwolba.com/' },
    { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=TBwv2qcAAAAJ' },
    { label: 'GitHub', href: 'https://github.com/benjaminwolba' },
  ],
} as const;

export const nav = [
  { label: 'Posts', href: '/posts/' },
  { label: 'About', href: '/about/' },
] as const;
