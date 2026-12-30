// Edit text, links, and image paths here to update the home page.
// Drop your own files into /public and change the `image` paths below.

export const HERO_IMAGE = '/collage.jpg';

export const COLLECTIONS = [
  {
    title: 'The Subject is Her',
    meta: '13 pieces · Acrylic on canvas',
    description:
      'A cinematic realism collection capturing unscripted everyday moments — quiet light, ordinary rooms, and the people who move through them.',
    image: '/placeholder-collection-1.png',
    imageAlt: 'Placeholder for The Subject is Her collection',
    cta: 'View Collection / Prints',
    href: '/contact',
  },
  {
    title: 'What It Takes',
    meta: '3 pieces · Companion collection',
    description:
      'A companion series to The Subject is Her, focused on the effort, patience, and small decisions behind a finished moment.',
    image: '/placeholder-collection-2.png',
    imageAlt: 'Placeholder for What It Takes collection',
    cta: 'View Collection',
    href: '/contact',
  },
];

export const DIGITAL_BUILDS = [
  {
    title: 'Turtle Explorer',
    description: 'An interactive 3D web experience built around the sea turtle murals of the Texas coast.',
    image: '/placeholder-digital-1.png',
    imageAlt: 'Placeholder for Turtle Explorer',
    href: '/turtle-explorer',
  },
  {
    title: 'Anchor Interactive',
    description: 'An augmented reality layer that lets a painted mural come to life through your phone.',
    image: '/placeholder-digital-2.png',
    imageAlt: 'Placeholder for Anchor Interactive',
    href: '/anchor-interactive',
  },
];

export const SOCIAL_LINKS = [
  { label: 'TikTok', href: 'https://www.tiktok.com/@leahgrundhauser' },
  { label: 'Instagram', href: 'https://www.instagram.com/leahmuralartist' },
  { label: 'Facebook', href: 'https://www.facebook.com/share/1EXfXWkasK/' },
] as const;
