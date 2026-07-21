import { locations } from '@/data/locations';
import SectionHeading from '@/components/SectionHeading';
import LocationCard from '@/components/LocationCard';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';

export default function LocationsPreview() {
  return (
    <section className="bg-ivory py-24 sm:py-32">
      <div className="container-capri">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Find Your Capri"
            title={
              <>
                Five kitchens
                <br />
                across the Emirates.
              </>
            }
            intro="Abu Dhabi, Sharjah and Ajman — each with its own neighbourhood and its own regulars."
          />
          <Reveal>
            <Button href="/locations" variant="outline">
              All Locations
            </Button>
          </Reveal>
        </div>

        <div className="mt-12">
          {locations.map((l) => (
            <LocationCard key={l.id} location={l} />
          ))}
          <div className="border-t border-charcoal/15" />
        </div>
      </div>
    </section>
  );
}
