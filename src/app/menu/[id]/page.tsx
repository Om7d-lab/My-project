import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { allDishes, getDish, menu } from '@/data/menu';
import { site } from '@/data/site';
import Button from '@/components/Button';
import DishCard from '@/components/DishCard';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';

export function generateStaticParams() {
  return allDishes.map((d) => ({ id: d.id }));
}

export function generateMetadata({
  params,
}: {
  params: { id: string };
}): Metadata {
  const dish = getDish(params.id);
  if (!dish) return { title: 'Dish not found' };
  return {
    title: `${dish.name} — AED ${dish.price}`,
    description:
      dish.description ||
      `${dish.name} at Capri Pizza — handmade Italian, AED ${dish.price}.`,
    alternates: { canonical: `/menu/${dish.id}` },
    openGraph: dish.image
      ? { images: [{ url: dish.image, width: 1200, height: 1500 }] }
      : undefined,
  };
}

export default function DishPage({ params }: { params: { id: string } }) {
  const dish = getDish(params.id);
  if (!dish) notFound();

  const related = menu
    .find((c) => c.slug === dish.categorySlug)
    ?.items.filter((d) => d.id !== dish.id && d.image)
    .slice(0, 4);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'MenuItem',
    name: dish.name,
    description: dish.description || undefined,
    image: dish.image || undefined,
    offers: {
      '@type': 'Offer',
      price: dish.price,
      priceCurrency: 'AED',
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <JsonLd data={schema} />
      <article className="bg-ivory pt-28 sm:pt-32">
        <div className="container-capri">
          <nav className="mb-8 flex items-center gap-2 text-xs uppercase tracking-wide2 text-espresso/50">
            <Link href="/menu" className="hover:text-tomato">
              Menu
            </Link>
            <span>/</span>
            <Link
              href={`/menu#${dish.categorySlug}`}
              className="hover:text-tomato"
            >
              {dish.category}
            </Link>
          </nav>

          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-square overflow-hidden bg-cream lg:sticky lg:top-28 lg:self-start">
              {dish.image ? (
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-gradient-to-br from-cream to-sand">
                  <span className="font-display text-3xl text-espresso/40">
                    {dish.name}
                  </span>
                </div>
              )}
            </div>

            <div className="pb-8">
              <Reveal>
                <p className="eyebrow">{dish.category}</p>
              </Reveal>
              <Reveal delay={0.05}>
                <h1 className="mt-4 font-display text-5xl font-light leading-[1.02] text-charcoal sm:text-6xl">
                  {dish.name}
                </h1>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-6 text-lg leading-relaxed text-espresso/70">
                  {dish.description ||
                    'Made by hand in our kitchen, from ingredients chosen with care.'}
                </p>
              </Reveal>

              {dish.tags.length > 0 && (
                <Reveal delay={0.12}>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {dish.tags.map((t) => (
                      <span
                        key={t}
                        className="border border-charcoal/15 px-3 py-1.5 text-[11px] uppercase tracking-wide2 text-espresso/60"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </Reveal>
              )}

              <Reveal delay={0.15}>
                <div className="mt-10 flex items-baseline gap-4 border-y border-charcoal/10 py-6">
                  <span className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                    Price
                  </span>
                  <span className="font-display text-4xl font-light text-tomato">
                    AED {dish.price}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.2}>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button href={site.orderUrl} external variant="solid">
                    Order This Dish
                  </Button>
                  <Button href="/menu" variant="outline">
                    Back to Menu
                  </Button>
                </div>
              </Reveal>

              <Reveal delay={0.25}>
                <p className="mt-8 text-sm leading-relaxed text-espresso/50">
                  Allergen & dietary information available in-store. Please let
                  our team know of any allergies before ordering.
                </p>
              </Reveal>
            </div>
          </div>

          {related && related.length > 0 && (
            <section className="mt-24 border-t border-charcoal/10 py-16">
              <h2 className="mb-10 font-display text-3xl font-light text-charcoal">
                More {dish.category}
              </h2>
              <div className="grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-4">
                {related.map((d, i) => (
                  <DishCard key={d.id} dish={d} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </article>
    </>
  );
}
