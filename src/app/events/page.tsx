import type { Metadata } from 'next';
import Image from 'next/image';
import PageHeader from '@/components/PageHeader';
import InquiryForm from '@/components/InquiryForm';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';
import { allDishes } from '@/data/menu';

export const metadata: Metadata = {
  title: 'Events — Celebrate at Capri',
  description:
    'Host birthdays, corporate dinners, family gatherings and celebrations at Capri Pizza. Enquire about events across the UAE.',
  alternates: { canonical: '/events' },
};

const occasions = [
  { title: 'Birthdays', copy: 'A table full of pizza, laughter and something sweet to finish.' },
  { title: 'Corporate Dinners', copy: 'Impress clients and reward teams in a warm, unstuffy setting.' },
  { title: 'Family Gatherings', copy: 'The kind of long, generous meal that families remember.' },
  { title: 'Celebrations', copy: 'Engagements, graduations, reunions — every milestone deserves good food.' },
  { title: 'Private Parties', copy: 'Take over a corner, or the whole room. We’ll shape it around you.' },
];

const eventSchema = {
  '@context': 'https://schema.org',
  '@type': 'Event',
  name: 'Private Events at Capri Pizza',
  description:
    'Host birthdays, corporate dinners, celebrations and private parties at Capri Pizza across the UAE.',
  eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
  location: {
    '@type': 'Place',
    name: 'Capri Pizza',
    address: { '@type': 'PostalAddress', addressCountry: 'AE' },
  },
  organizer: { '@type': 'Organization', name: 'Capri Pizza' },
};

const heroImg = allDishes.find((d) => d.id === 'pizza-meat-lover')?.image || allDishes.find((d) => d.image)!.image!;

export default function EventsPage() {
  return (
    <>
      <JsonLd data={eventSchema} />
      <PageHeader
        eyebrow="Events"
        title={
          <>
            Gather your
            <br />
            people.
          </>
        }
        intro="From an intimate birthday to a full corporate dinner, we build events around your table — and your budget."
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-capri">
          <SectionHeading
            eyebrow="Occasions"
            title="Made for the moments worth marking."
          />
          <div className="mt-12 grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {occasions.map((o, i) => (
              <Reveal key={o.title} delay={i * 0.05}>
                <div className="h-full bg-ivory p-8">
                  <span className="font-display text-2xl font-light text-tomato">
                    0{i + 1}
                  </span>
                  <h3 className="mt-4 font-display text-xl text-charcoal">
                    {o.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/70">
                    {o.copy}
                  </p>
                </div>
              </Reveal>
            ))}
            <div className="relative hidden min-h-[220px] bg-cream lg:block">
              <Image
                src={heroImg}
                alt="A Capri Pizza spread for events"
                fill
                sizes="33vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-capri grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="Enquire"
            title="Tell us about your event."
            intro="Share a few details and our events team will design something around you."
          />
          <div>
            <InquiryForm context="Event" />
          </div>
        </div>
      </section>
    </>
  );
}
