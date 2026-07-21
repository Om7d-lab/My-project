import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'How Capri Pizza uses cookies and similar technologies on this website.',
  alternates: { canonical: '/cookie-policy' },
};

export default function CookiePage() {
  return (
    <LegalPage
      title="Cookie Policy"
      updated="July 2026"
      intro="How we use cookies and similar technologies to keep this site working well."
      sections={[
        {
          heading: 'What are cookies?',
          body: [
            'Cookies are small text files stored on your device when you visit a website. They help the site remember your preferences and understand how it is used.',
          ],
        },
        {
          heading: 'How we use them',
          body: [
            'We use essential cookies to make the website function, and analytics cookies to understand traffic and improve the experience. Where required, we use cookies for marketing only with your consent.',
          ],
        },
        {
          heading: 'Managing cookies',
          body: [
            'You can control and delete cookies through your browser settings. Blocking some cookies may affect how parts of the site work.',
          ],
        },
        {
          heading: 'Changes',
          body: [
            'We may update this policy as our use of cookies evolves. Please check back for the latest version.',
          ],
        },
      ]}
    />
  );
}
