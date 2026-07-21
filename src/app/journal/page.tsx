import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';
import { posts } from '@/data/journal';

export const metadata: Metadata = {
  title: 'Journal — Stories from the Kitchen',
  description:
    'The Capri Pizza Journal — the art of Italian pizza, the perfect dough, ingredients, pairings and stories from behind the kitchen.',
  alternates: { canonical: '/journal' },
};

export default function JournalPage() {
  const [featured, ...rest] = posts;
  return (
    <>
      <PageHeader
        eyebrow="Journal"
        title={
          <>
            Stories from
            <br />
            the kitchen.
          </>
        }
        intro="Notes on dough, ingredients, craft and the people who make Capri what it is."
      />

      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri">
          {/* Featured */}
          <Reveal>
            <Link
              href={`/journal/${featured.slug}`}
              data-cursor="hover"
              className="group grid gap-8 border-b border-charcoal/10 pb-16 lg:grid-cols-2 lg:gap-14"
            >
              <div className="relative aspect-[16/11] overflow-hidden bg-cream">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[900ms] ease-capri group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col justify-center">
                <p className="eyebrow">
                  {featured.category} · {featured.readTime} read
                </p>
                <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] text-charcoal transition-colors group-hover:text-tomato sm:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-md text-espresso/70">
                  {featured.excerpt}
                </p>
                <span className="mt-6 text-xs uppercase tracking-wide2 text-tomato">
                  Read the story →
                </span>
              </div>
            </Link>
          </Reveal>

          {/* Grid */}
          <div className="mt-16 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 3) * 0.05}>
                <Link
                  href={`/journal/${p.slug}`}
                  data-cursor="hover"
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[900ms] ease-capri group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-4 text-[11px] uppercase tracking-wide2 text-espresso/50">
                    {p.category} · {p.readTime}
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-light text-charcoal transition-colors group-hover:text-tomato">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/60">
                    {p.excerpt}
                  </p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
