import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { getPost, posts } from '@/data/journal';
import { site } from '@/data/site';
import Reveal from '@/components/Reveal';
import JsonLd from '@/components/JsonLd';

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getPost(params.slug);
  if (!post) return { title: 'Story not found' };
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      images: [{ url: post.image }],
    },
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const post = getPost(params.slug);
  if (!post) notFound();

  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.date,
    author: { '@type': 'Organization', name: site.name },
    publisher: { '@type': 'Organization', name: site.name },
  };

  return (
    <>
      <JsonLd data={schema} />
      <article className="bg-ivory">
        <header className="relative h-[70vh] min-h-[440px] overflow-hidden">
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-charcoal/40" />
          <div className="container-capri absolute inset-x-0 bottom-0 pb-14 text-ivory">
            <p className="eyebrow text-gold">
              {post.category} · {post.readTime} read
            </p>
            <h1 className="mt-4 max-w-3xl font-display text-4xl font-light leading-[1.05] sm:text-6xl">
              {post.title}
            </h1>
          </div>
        </header>

        <div className="container-capri py-16 sm:py-24">
          <div className="mx-auto max-w-2xl">
            <Reveal>
              <p className="font-display text-2xl font-light leading-snug text-charcoal">
                {post.excerpt}
              </p>
            </Reveal>
            <div className="mt-8 space-y-6">
              {post.body.map((p, i) => (
                <Reveal key={i} delay={i * 0.04}>
                  <p className="text-lg leading-relaxed text-espresso/80">{p}</p>
                </Reveal>
              ))}
            </div>

            <div className="mt-12 border-t border-charcoal/10 pt-6">
              <Link
                href="/journal"
                className="link-underline text-xs uppercase tracking-wide2 text-tomato"
              >
                ← Back to the Journal
              </Link>
            </div>
          </div>
        </div>

        <section className="border-t border-charcoal/10 bg-cream py-16">
          <div className="container-capri">
            <h2 className="mb-10 font-display text-3xl font-light text-charcoal">
              Keep reading
            </h2>
            <div className="grid gap-8 sm:grid-cols-3">
              {more.map((p) => (
                <Link
                  key={p.slug}
                  href={`/journal/${p.slug}`}
                  data-cursor="hover"
                  className="group block"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-ivory">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-capri group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-light text-charcoal transition-colors group-hover:text-tomato">
                    {p.title}
                  </h3>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </article>
    </>
  );
}
