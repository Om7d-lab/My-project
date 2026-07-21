import { signatureDishes } from '@/data/menu';
import DishCard from '@/components/DishCard';
import SectionHeading from '@/components/SectionHeading';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';

export default function SignatureDishes() {
  const dishes = signatureDishes.slice(0, 6);
  return (
    <section id="signature" className="bg-ivory py-24 sm:py-32">
      <div className="container-capri">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Signature Dishes"
            title={
              <>
                The ones people
                <br />
                come back for.
              </>
            }
            intro="A handful of favourites from the menu — each one photographed exactly as it arrives at your table."
          />
          <Reveal>
            <Button href="/menu" variant="outline">
              View Full Menu
            </Button>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3">
          {dishes.map((dish, i) => (
            <DishCard key={dish.id} dish={dish} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
