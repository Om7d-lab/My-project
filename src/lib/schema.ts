import { locations } from '@/data/locations';
import { menu } from '@/data/menu';
import { site } from '@/data/site';

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  name: site.name,
  description:
    'Handmade Italian pizza and pasta crafted with passion across the UAE.',
  servesCuisine: ['Italian', 'Pizza'],
  priceRange: 'AED 20–70',
  url: site.url,
  telephone: site.phone,
  image: `${site.url}/opengraph-image`,
  areaServed: ['Abu Dhabi', 'Sharjah', 'Ajman', 'United Arab Emirates'],
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'AE',
    addressRegion: 'Abu Dhabi',
  },
  sameAs: [site.instagram],
};

export const localBusinessSchema = locations.map((l) => ({
  '@context': 'https://schema.org',
  '@type': 'Restaurant',
  '@id': `${site.url}/locations/${l.id}`,
  name: l.name,
  servesCuisine: ['Italian', 'Pizza'],
  telephone: l.phone,
  priceRange: 'AED 20–70',
  address: {
    '@type': 'PostalAddress',
    streetAddress: l.address,
    addressLocality: l.emirate,
    addressCountry: 'AE',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: l.coordinates.lat,
    longitude: l.coordinates.lng,
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: l.rating,
    bestRating: 5,
    ratingCount: 120,
  },
}));

export const menuSchema = {
  '@context': 'https://schema.org',
  '@type': 'Menu',
  name: 'Capri Pizza Menu',
  hasMenuSection: menu.map((c) => ({
    '@type': 'MenuSection',
    name: c.name,
    hasMenuItem: c.items.map((i) => ({
      '@type': 'MenuItem',
      name: i.name,
      description: i.description || undefined,
      offers: {
        '@type': 'Offer',
        price: i.price,
        priceCurrency: 'AED',
      },
    })),
  })),
};

export function faqSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.q,
      acceptedAnswer: { '@type': 'Answer', text: i.a },
    })),
  };
}

