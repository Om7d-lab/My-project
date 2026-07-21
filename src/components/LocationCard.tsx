import Link from 'next/link';
import type { Location } from '@/data/locations';

export default function LocationCard({ location }: { location: Location }) {
  const tel = location.phone.replace(/\s/g, '');
  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    location.mapQuery
  )}`;

  return (
    <div className="group flex flex-col border-t border-charcoal/15 py-8 transition-colors md:flex-row md:items-start md:gap-10">
      <div className="flex items-center gap-3 md:w-48 md:shrink-0">
        <span className="font-display text-3xl font-light text-tomato">
          {location.rating.toFixed(1)}
        </span>
        <span className="text-[10px] uppercase tracking-wide2 text-espresso/50">
          Google
          <br />
          rating
        </span>
      </div>

      <div className="mt-4 flex-1 md:mt-0">
        <h3 className="font-display text-2xl font-normal text-charcoal">
          {location.name.replace('Capri Pizza — ', '')}
        </h3>
        <p className="mt-1 text-sm text-espresso/60">
          {location.area} · {location.emirate}
        </p>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-espresso/70">
          {location.address}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {location.services.map((s) => (
            <span
              key={s}
              className="border border-charcoal/15 px-3 py-1 text-[10px] uppercase tracking-wide2 text-espresso/60"
            >
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-4 text-xs uppercase tracking-wide2 md:mt-1 md:flex-col md:items-end md:gap-3">
        <a href={`tel:${tel}`} className="link-underline text-charcoal hover:text-tomato">
          Call {location.phone}
        </a>
        <a
          href={mapHref}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline text-charcoal hover:text-tomato"
        >
          Directions
        </a>
        <Link
          href={`/locations/${location.id}`}
          className="link-underline text-tomato"
        >
          Details →
        </Link>
      </div>
    </div>
  );
}
