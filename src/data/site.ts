export const site = {
  name: 'Capri Pizza',
  tagline: 'A Taste of Italy, Crafted for the Moment.',
  url: 'https://capripizza.ae',
  orderUrl: 'https://capripizza.eat-me.online/en',
  instagram: 'https://www.instagram.com/capripizza.ae/',
  instagramHandle: '@capripizza.ae',
  email: 'hello@capripizza.ae',
  phone: '050 226 6485',
};

export const primaryNav = [
  { label: 'Menu', href: '/menu' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'Locations', href: '/locations' },
  { label: 'Reservations', href: '/reservations' },
  { label: 'Events', href: '/events' },
  { label: 'Journal', href: '/journal' },
];

export const footerNav: { title: string; links: { label: string; href: string }[] }[] = [
  {
    title: 'Discover',
    links: [
      { label: 'Menu', href: '/menu' },
      { label: 'Our Story', href: '/our-story' },
      { label: 'Locations', href: '/locations' },
      { label: 'Journal', href: '/journal' },
    ],
  },
  {
    title: 'Experience',
    links: [
      { label: 'Reservations', href: '/reservations' },
      { label: 'Events', href: '/events' },
      { label: 'Private Dining', href: '/private-dining' },
      { label: 'Gift Cards', href: '/gift-cards' },
      { label: 'The Capri Circle', href: '/capri-circle' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms & Conditions', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookie-policy' },
      { label: 'Refund & Delivery', href: '/refund-delivery' },
    ],
  },
];
