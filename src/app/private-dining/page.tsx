import type { Metadata } from 'next';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import InquiryForm from '@/components/InquiryForm';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { allDishes } from '@/data/menu';

export const metadata: Metadata = {
  title: 'Private Dining',
  description:
    'Private dining at Capri Pizza — a dedicated space, a curated Italian menu and attentive service for your special gathering.',
  alternates: { canonical: '/private-dining' },
};

const img =
  allDishes.find((d) => d.id === 'pizza-sweet-pepper-burrata')?.image ||
  allDishes.find((d) => d.image)!.image!;

const inclusions = [
  { t: 'A space of your own', d: 'A dedicated corner or room, dressed for the occasion.' },
  { t: 'A curated menu', d: 'Sharing boards, signature pizzas and pasta, built to your taste.' },
  { t: 'Attentive service', d: 'A team that reads the room so you can enjoy your guests.' },
  { t: 'Flexible timings', d: 'Lunch, dinner or a long evening — we work to your schedule.' },
];

export default function PrivateDiningPage() {
  return (
    <>
      <PageHeader
        eyebrow="Private Dining"
        title={
          <>
            An evening,
            <br />
            entirely yours.
          </>
        }
        intro="A dedicated space, a menu shaped around you, and the warm Italian hospitality Capri is known for."
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-capri grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={img}
                alt="Private dining at Capri Pizza"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div>
            <SectionHeading
              eyebrow="What's included"
              title="Everything considered, nothing generic."
            />
            <div className="mt-8 divide-y divide-charcoal/10 border-y border-charcoal/10">
              {inclusions.map((it, i) => (
                <Reveal key={it.t} delay={i * 0.05}>
                  <div className="flex gap-6 py-5">
                    <span className="font-display text-xl font-light text-tomato">
                      0{i + 1}
                    </span>
                    <div>
                      <h3 className="font-medium text-charcoal">{it.t}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-espresso/70">
                        {it.d}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-capri grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="Enquire"
            title="Plan your private dining."
            intro="Tell us the occasion and the shape of your evening. We'll take care of the rest."
          />
          <div>
            <InquiryForm context="Private dining experience" />
          </div>
        </div>
      </section>
    </>
  );
}
