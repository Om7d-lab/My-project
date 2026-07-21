import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Capri Pizza',
    short_name: 'Capri',
    description: 'Italian soul, reimagined for the digital world.',
    start_url: '/',
    display: 'standalone',
    background_color: '#1A1613',
    theme_color: '#1A1613',
    icons: [
      {
        src: '/icon.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
  };
}
