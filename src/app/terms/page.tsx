import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms that apply when you use the Capri Pizza website and services.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      updated="July 2026"
      intro="The terms that apply when you use our website, order, or book with us."
      sections={[
        {
          heading: 'Using our website',
          body: [
            'By accessing this website you agree to use it lawfully and not to misuse it or interfere with its operation. Content on this site is provided for general information about Capri Pizza.',
          ],
        },
        {
          heading: 'Orders & bookings',
          body: [
            'Orders and reservations are subject to availability and confirmation. Prices are shown in AED and may change. We do our best to keep menu, pricing and availability accurate, but occasional errors may occur.',
          ],
        },
        {
          heading: 'Gift cards & loyalty',
          body: [
            'Gift cards and Capri Circle benefits are subject to their own terms, including validity periods and redemption conditions. They cannot be exchanged for cash unless required by law.',
          ],
        },
        {
          heading: 'Intellectual property',
          body: [
            'The Capri Pizza name, logo, photography and site design are our property or used with permission, and may not be reproduced without consent.',
          ],
        },
        {
          heading: 'Liability',
          body: [
            'To the extent permitted by law, we are not liable for indirect or incidental losses arising from use of this website. Nothing in these terms limits liability that cannot be limited under applicable law.',
          ],
        },
        {
          heading: 'Governing law',
          body: [
            'These terms are governed by the laws of the United Arab Emirates.',
          ],
        },
      ]}
    />
  );
}
