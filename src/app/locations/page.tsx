import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import LocationCard from '@/components/LocationCard';
import MapEmbed from '@/components/MapEmbed';
import JsonLd from '@/components/JsonLd';
import { locations } from '@/data/locations';
import { localBusinessSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'Locations — Abu Dhabi, Sharjah & Ajman',
  description:
    'Find your nearest Capri Pizza. Five Italian kitchens across Abu Dhabi (Khalifa City, Rabdan, Al Shamkha), Sharjah and Ajman.',
  alternates: { canonical: '/locations' },
};

export default function LocationsPage() {
  return (
    <>
      <JsonLd data={localBusinessSchema} />
      <PageHeader
        eyebrow="Locations"
        title={
          <>
            Find your
            <br />
            Capri.
          </>
        }
        intro="Five kitchens across the Emirates — each with its own neighbourhood and its own regulars."
      />

      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri">
          {locations.map((l) => (
            <LocationCard key={l.id} location={l} />
          ))}
          <div className="border-t border-charcoal/15" />
        </div>
      </section>

      <section className="bg-cream">
        <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {locations.map((l) => (
            <div key={l.id} className="relative aspect-[4/3] overflow-hidden">
              <MapEmbed query={l.mapQuery} title={`Map — ${l.name}`} />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/80 to-transparent p-5">
                <p className="font-display text-lg text-ivory">
                  {l.name.replace('Capri Pizza — ', '')}
                </p>
                <p className="text-xs text-ivory/70">{l.emirate}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
