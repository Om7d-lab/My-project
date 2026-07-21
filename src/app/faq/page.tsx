import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import Accordion from '@/components/Accordion';
import Button from '@/components/Button';
import JsonLd from '@/components/JsonLd';
import { faqs } from '@/data/faq';
import { faqSchema } from '@/lib/schema';

export const metadata: Metadata = {
  title: 'FAQ — Frequently Asked Questions',
  description:
    'Answers to common questions about Capri Pizza — delivery, locations, reservations, events, dietary options, loyalty and gift cards.',
  alternates: { canonical: '/faq' },
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqSchema(faqs)} />
      <PageHeader
        eyebrow="FAQ"
        title={
          <>
            Good questions,
            <br />
            honest answers.
          </>
        }
        intro="Everything you might want to know before your first Capri visit."
      />
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri max-w-3xl">
          <Accordion items={faqs} />
          <div className="mt-12 flex flex-col items-start gap-4 border-t border-charcoal/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-espresso/70">Still have a question?</p>
            <Button href="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
