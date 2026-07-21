import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import GiftCardBuilder from '@/components/GiftCardBuilder';

export const metadata: Metadata = {
  title: 'Gift Cards — The Taste of Italy, Gifted',
  description:
    'Send a Capri Pizza digital gift card. Choose AED 100, 250, 500 or a custom amount, add a message, and deliver instantly by email.',
  alternates: { canonical: '/gift-cards' },
};

export default function GiftCardsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Gift Cards"
        title={
          <>
            The taste of Italy,
            <br />
            beautifully gifted.
          </>
        }
        intro="A digital gift card that feels like a real one. Choose an amount, add a message, and send it in seconds."
      />
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri">
          <GiftCardBuilder />
        </div>
      </section>
    </>
  );
}
