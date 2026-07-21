import Image from 'next/image';
import { allDishes } from '@/data/menu';
import { site } from '@/data/site';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';

// Uses Capri's own food photography as a stand-in for the live Instagram feed.
const feed = allDishes.filter((d) => d.image).slice(0, 6);

export default function InstagramGrid() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-capri">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="@capripizza.ae"
            title="Follow the Capri experience"
            intro="Food, reels, atmosphere and the moments in between. Join the table on Instagram."
          />
          <Reveal>
            <a
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline whitespace-nowrap text-xs uppercase tracking-wide2 text-tomato"
            >
              Follow the Capri Experience →
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-2 sm:grid-cols-3 md:gap-3 lg:grid-cols-6">
          {feed.map((d, i) => (
            <a
              key={d.id}
              href={site.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="hover"
              className="group relative aspect-square overflow-hidden bg-cream"
              aria-label={`${d.name} on Instagram`}
            >
              <Image
                src={d.image!}
                alt={d.name}
                fill
                sizes="(max-width: 640px) 50vw, 16vw"
                className="object-cover transition-transform duration-700 ease-capri group-hover:scale-110"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-charcoal/40 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                <span className="text-[10px] uppercase tracking-luxe text-ivory">
                  View
                </span>
              </div>
              {i === 0 && (
                <span className="absolute right-2 top-2 text-ivory drop-shadow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
                    <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.6" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
