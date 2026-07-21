'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import type { Dish } from '@/data/menu';

export default function DishCard({
  dish,
  index = 0,
}: {
  dish: Dish;
  index?: number;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8%' }}
      transition={{ duration: 0.7, delay: (index % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <Link
        href={`/menu/${dish.id}`}
        className="block"
        data-cursor="hover"
        aria-label={`View ${dish.name} — AED ${dish.price}`}
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-cream">
          {dish.image ? (
            <Image
              src={dish.image}
              alt={dish.name}
              fill
              sizes="(max-width: 768px) 50vw, 33vw"
              className="object-cover transition-transform duration-[900ms] ease-capri group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-cream to-sand">
              <span className="font-display text-2xl text-espresso/40">
                {dish.name}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {dish.tags?.length > 0 && (
            <div className="absolute left-3 top-3 flex gap-1.5">
              {dish.tags.map((t) => (
                <span
                  key={t}
                  className="bg-ivory/90 px-2 py-1 text-[9px] font-medium uppercase tracking-wide2 text-charcoal backdrop-blur"
                >
                  {t}
                </span>
              ))}
            </div>
          )}
          <span className="absolute bottom-3 right-3 translate-y-2 bg-tomato px-3 py-1.5 text-xs font-medium text-ivory opacity-0 transition-all duration-500 ease-capri group-hover:translate-y-0 group-hover:opacity-100">
            View dish
          </span>
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-3">
          <h3 className="font-display text-lg font-normal leading-tight text-charcoal transition-colors group-hover:text-tomato">
            {dish.name}
          </h3>
          <span className="whitespace-nowrap font-sans text-sm font-medium text-espresso">
            AED {dish.price}
          </span>
        </div>
        {dish.description && (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-espresso/60">
            {dish.description}
          </p>
        )}
      </Link>
    </motion.article>
  );
}
