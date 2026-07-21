import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import ReservationForm from '@/components/reservation/ReservationForm';

export const metadata: Metadata = {
  title: 'Reservations — Book a Table',
  description:
    'Book a table at Capri Pizza. Reserve at any of our Italian kitchens across Abu Dhabi, Sharjah and Ajman.',
  alternates: { canonical: '/reservations' },
};

export default function ReservationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Reservations"
        title={
          <>
            Book your
            <br />
            table.
          </>
        }
        intro="A few short steps and your table is set. We'll call to confirm."
      />
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri">
          <ReservationForm />
        </div>
      </section>
    </>
  );
}
