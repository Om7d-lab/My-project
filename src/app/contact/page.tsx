import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import ContactForm from '@/components/ContactForm';
import Reveal from '@/components/Reveal';
import { site } from '@/data/site';
import { locations } from '@/data/locations';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Capri Pizza — questions, feedback, events and press. Find phone numbers for every location across the UAE.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            Say
            <br />
            ciao.
          </>
        }
        intro="Questions, feedback or something to celebrate — we’d love to hear from you."
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-capri grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <SectionHeading eyebrow="Message us" title="Drop us a line." />
            <div className="mt-8">
              <ContactForm />
            </div>
          </div>

          <div>
            <Reveal>
              <div className="border-t border-charcoal/15 py-6">
                <p className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                  Email
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 block font-display text-2xl text-charcoal hover:text-tomato"
                >
                  {site.email}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="border-t border-charcoal/15 py-6">
                <p className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                  Instagram
                </p>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block font-display text-2xl text-charcoal hover:text-tomato"
                >
                  {site.instagramHandle}
                </a>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="border-y border-charcoal/15 py-6">
                <p className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                  Call a kitchen
                </p>
                <ul className="mt-3 space-y-2">
                  {locations.map((l) => (
                    <li key={l.id} className="flex justify-between text-sm">
                      <span className="text-espresso/70">
                        {l.name.replace('Capri Pizza — ', '')}
                      </span>
                      <a
                        href={`tel:${l.phone.replace(/\s/g, '')}`}
                        className="text-charcoal hover:text-tomato"
                      >
                        {l.phone}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
