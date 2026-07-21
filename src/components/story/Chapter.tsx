'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Reveal from '@/components/Reveal';
import clsx from 'clsx';

export default function Chapter({
  index,
  eyebrow,
  title,
  body,
  image,
  flip,
}: {
  index: string;
  eyebrow: string;
  title: string;
  body: string[];
  image: string;
  flip?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section className="border-b border-charcoal/10 py-20 sm:py-28">
      <div
        className={clsx(
          'container-capri grid items-center gap-12 lg:grid-cols-2 lg:gap-20',
          flip && 'lg:[&>*:first-child]:order-2'
        )}
      >
        <div ref={ref} className="relative aspect-[4/5] overflow-hidden">
          <motion.div style={{ y, scale }} className="absolute inset-0">
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          <span className="absolute left-5 top-5 font-display text-6xl font-light text-ivory/90 mix-blend-difference">
            {index}
          </span>
        </div>

        <div>
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-4 font-display text-4xl font-light leading-[1.05] text-charcoal sm:text-5xl">
              {title}
            </h2>
          </Reveal>
          {body.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.05}>
              <p className="mt-5 max-w-md text-base leading-relaxed text-espresso/70">
                {p}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
