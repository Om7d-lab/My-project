import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getLocation, locations } from '@/data/locations';
import { site } from '@/data/site';
import PageHeader from '@/components/PageHeader';
import MapEmbed from '@/components/MapEmbed';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';

export function generateStaticParams() {
  return locations.map((l) => ({ id: l.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const l = getLocation(params.id);
  if (!l) return { title: 'Location not found' };
  return {
    title: `${l.name.replace('Capri Pizza — ', '')} — ${l.emirate}`,
    description: `Capri Pizza ${l.area}, ${l.emirate}. ${l.address}. Call ${l.phone}. Rated ${l.rating}/5.`,
    alternates: { canonical: `/locations/${l.id}` },
  };
}

export default function LocationDetail({
  params,
}: {
  params: { id: string };
}) {
  const l = getLocation(params.id);
  if (!l) notFound();

  const tel = l.phone.replace(/\s/g, '');
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    l.mapQuery
  )}`;

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: l.name,
    telephone: l.phone,
    servesCuisine: ['Italian', 'Pizza'],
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
  };

  return (
    <>
      <JsonLd data={schema} />
      <PageHeader
        eyebrow={`${l.emirate} · Rated ${l.rating}/5`}
        title={l.name.replace('Capri Pizza — ', '')}
        intro={l.address}
      />

      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <Reveal>
              <div className="border-t border-charcoal/15 py-6">
                <p className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                  Opening Hours
                </p>
                <ul className="mt-3 space-y-2">
                  {l.hours.map((h) => (
                    <li
                      key={h.days}
                      className="flex justify-between text-sm text-espresso/80"
                    >
                      <span>{h.days}</span>
                      <span className="tabular-nums">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="border-t border-charcoal/15 py-6">
                <p className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                  Services
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {l.services.map((s) => (
                    <span
                      key={s}
                      className="border border-charcoal/15 px-3 py-1.5 text-[11px] uppercase tracking-wide2 text-espresso/60"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="border-y border-charcoal/15 py-6">
                <p className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                  Contact
                </p>
                <a
                  href={`tel:${tel}`}
                  className="mt-3 block font-display text-2xl text-charcoal hover:text-tomato"
                >
                  {l.phone}
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button href={site.orderUrl} external variant="solid">
                  Order Online
                </Button>
                <Button href={`tel:${tel}`} variant="outline" magnetic={false}>
                  Call Now
                </Button>
                <Button href={mapHref} external variant="ghost">
                  Directions →
                </Button>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="mt-10 flex gap-6">
                <Link
                  href="/reservations"
                  className="link-underline text-xs uppercase tracking-wide2 text-tomato"
                >
                  Book a Table
                </Link>
                <Link
                  href="/locations"
                  className="link-underline text-xs uppercase tracking-wide2 text-espresso/60"
                >
                  All Locations
                </Link>
              </div>
            </Reveal>
          </div>

          <div className="relative min-h-[400px] overflow-hidden bg-cream lg:min-h-full">
            <MapEmbed query={l.mapQuery} title={`Map — ${l.name}`} />
          </div>
        </div>
      </section>
    </>
  );
}
