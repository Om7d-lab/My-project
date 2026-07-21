import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Refund & Delivery Policy',
  description:
    'Capri Pizza refund and delivery policy — delivery areas, timing, and how we handle issues with your order.',
  alternates: { canonical: '/refund-delivery' },
};

export default function RefundDeliveryPage() {
  return (
    <LegalPage
      title="Refund & Delivery Policy"
      updated="July 2026"
      intro="Everything you need to know about delivery, and how we make things right."
      sections={[
        {
          heading: 'Delivery areas & timing',
          body: [
            'Delivery is available from participating Capri Pizza locations to nearby areas. Estimated delivery times are shown at checkout and may vary with distance, weather and demand.',
          ],
        },
        {
          heading: 'Delivery charges',
          body: [
            'Any delivery fee is displayed clearly before you confirm your order. Minimum order values may apply in some areas.',
          ],
        },
        {
          heading: 'If something is wrong',
          body: [
            'We want every order to arrive exactly as it should. If an item is missing, incorrect or not up to standard, please contact the location that prepared your order, or email hello@capripizza.ae, as soon as possible.',
          ],
        },
        {
          heading: 'Refunds & replacements',
          body: [
            'Where an order is confirmed to be incorrect or of unacceptable quality, we will arrange a replacement or a refund for the affected items. Refunds are issued to the original payment method and timing depends on your bank or provider.',
            'As food is prepared fresh to order, we are generally unable to accept returns or offer refunds for change of mind once preparation has begun.',
          ],
        },
        {
          heading: 'Cancellations',
          body: [
            'Orders can be cancelled before preparation begins. Once your order is being prepared, we may be unable to cancel it.',
          ],
        },
      ]}
    />
  );
}
