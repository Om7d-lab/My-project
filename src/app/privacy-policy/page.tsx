import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Capri Pizza collects, uses and protects your personal data.',
  alternates: { canonical: '/privacy-policy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="July 2026"
      intro="Your privacy matters to us. This policy explains what we collect and why."
      sections={[
        {
          heading: 'Information we collect',
          body: [
            'When you place an order, book a table, join The Capri Circle or contact us, we may collect information such as your name, phone number, email address and any details you choose to share with us.',
            'We also collect limited technical information — such as device and browser type and general usage data — to keep our website working and to improve it.',
          ],
        },
        {
          heading: 'How we use your information',
          body: [
            'We use your information to fulfil orders and reservations, respond to enquiries, operate our loyalty program, and — where you have agreed — to send you offers and news.',
            'We do not sell your personal data.',
          ],
        },
        {
          heading: 'Sharing',
          body: [
            'We may share information with trusted service providers who help us operate — for example delivery, payment and email partners — strictly to provide our services, and under appropriate safeguards.',
          ],
        },
        {
          heading: 'Your choices',
          body: [
            'You can ask us to access, correct or delete your personal data, and you can opt out of marketing at any time. Contact us at hello@capripizza.ae to make a request.',
          ],
        },
        {
          heading: 'Retention & security',
          body: [
            'We keep personal data only as long as necessary for the purposes described here, and we use reasonable measures to protect it against loss or misuse.',
          ],
        },
      ]}
    />
  );
}
