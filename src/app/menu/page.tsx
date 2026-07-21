import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import MenuExperience from '@/components/menu/MenuExperience';
import JsonLd from '@/components/JsonLd';
import { menuSchema } from '@/lib/schema';
import { site } from '@/data/site';
import Button from '@/components/Button';

export const metadata: Metadata = {
  title: 'Menu — Pizza, Pasta & More',
  description:
    'Explore the Capri Pizza menu: handmade Neapolitan-style pizza, fresh pasta, appetizers, desserts and drinks. Italian pizza across the UAE.',
  alternates: { canonical: '/menu' },
};

export default function MenuPage() {
  return (
    <>
      <JsonLd data={menuSchema} />
      <PageHeader
        eyebrow="The Menu"
        title={
          <>
            A menu built for
            <br />
            the middle of the table.
          </>
        }
        intro="Slow-proofed pizza, fresh pasta and everything in between — photographed exactly as it arrives. Prices in AED."
      />
      <MenuExperience />
      <section className="bg-cream py-16">
        <div className="container-capri flex flex-col items-center gap-6 text-center">
          <p className="max-w-md text-espresso/70">
            Ready to eat? Order online for delivery or pickup from your nearest
            Capri kitchen.
          </p>
          <Button href={site.orderUrl} external variant="solid">
            Order Online
          </Button>
        </div>
      </section>
    </>
  );
}
