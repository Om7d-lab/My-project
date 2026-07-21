'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { signatureDishes } from '@/data/menu';
import Reveal from '@/components/Reveal';
import Button from '@/components/Button';

const img =
  signatureDishes.find((d) => d.id === 'pizza-truffle')?.image ||
  signatureDishes[0]?.image ||
  '';

export default function StorySection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);

  return (
    <section id="story" className="bg-cream py-24 sm:py-32">
      <div className="container-capri grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div ref={ref} className="relative aspect-[4/5] overflow-hidden">
          {img && (
            <motion.div style={{ y: imgY, scale }} className="absolute inset-0">
              <Image
                src={img}
                alt="A Capri Pizza, handmade and wood-fired"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          )}
          <div className="absolute inset-0 ring-1 ring-inset ring-charcoal/10" />
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">Our Story</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] text-charcoal sm:text-5xl">
              Italian soul,
              <br />
              <span className="italic text-tomato">reimagined</span> for the UAE.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-base leading-relaxed text-espresso/70">
              Capri Pizza began with a simple belief — that a great pizza is a
              small act of hospitality. Dough proofed slowly, ingredients chosen
              with care, and a fierce oven that gives every base its blistered
              character.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-4 max-w-md text-base leading-relaxed text-espresso/70">
              From Ajman to Abu Dhabi, every Capri kitchen carries the same
              promise: made by hand, made with passion, made to be remembered.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/our-story" variant="solid">
                Read Our Story
              </Button>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-charcoal/10 pt-8">
            {[
              { n: '5', l: 'Locations' },
              { n: '4.9', l: 'Top rating' },
              { n: '100%', l: 'Handmade' },
            ].map((s, i) => (
              <Reveal key={s.l} delay={0.1 + i * 0.05}>
                <div>
                  <p className="font-display text-4xl font-light text-charcoal">
                    {s.n}
                  </p>
                  <p className="mt-1 text-[11px] uppercase tracking-wide2 text-espresso/50">
                    {s.l}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
