'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { menu } from '@/data/menu';
import DishCard from '@/components/DishCard';

const dietaryFilters = ['Vegetarian', 'Spicy'];

export default function MenuExperience() {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState<string | null>(null);
  const [filter, setFilter] = useState<string | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return menu
      .map((cat) => ({
        ...cat,
        items: cat.items.filter((it) => {
          const matchesQuery =
            !q ||
            it.name.toLowerCase().includes(q) ||
            it.description.toLowerCase().includes(q);
          const matchesFilter = !filter || it.tags.includes(filter);
          const matchesCat = !active || cat.slug === active;
          return matchesQuery && matchesFilter && matchesCat;
        }),
      }))
      .filter((cat) => cat.items.length > 0);
  }, [query, filter, active]);

  const totalResults = filtered.reduce((n, c) => n + c.items.length, 0);

  return (
    <div className="bg-ivory">
      {/* Sticky category + search bar */}
      <div className="sticky top-[68px] z-40 border-b border-charcoal/10 bg-ivory/90 backdrop-blur-md md:top-20">
        <div className="container-capri py-4">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex gap-2 overflow-x-auto">
              <button
                onClick={() => setActive(null)}
                className={chip(active === null)}
              >
                All
              </button>
              {menu.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setActive(cat.slug)}
                  className={chip(active === cat.slug)}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="flex gap-2">
                {dietaryFilters.map((f) => (
                  <button
                    key={f}
                    onClick={() => setFilter(filter === f ? null : f)}
                    className={chip(filter === f)}
                    aria-pressed={filter === f}
                  >
                    {f}
                  </button>
                ))}
              </div>
              <label className="relative flex-1 lg:w-56">
                <span className="sr-only">Search the menu</span>
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes…"
                  className="w-full border-b border-charcoal/20 bg-transparent py-2 pl-6 text-sm text-charcoal placeholder:text-espresso/40 focus:border-tomato focus:outline-none"
                />
                <svg
                  className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-espresso/50"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden
                >
                  <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.6" />
                  <path d="m20 20-3-3" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="container-capri py-16 sm:py-20">
        {totalResults === 0 && (
          <p className="py-24 text-center font-display text-2xl text-espresso/50">
            No dishes match “{query}”.
          </p>
        )}

        <AnimatePresence mode="popLayout">
          {filtered.map((cat) => (
            <motion.section
              key={cat.slug}
              id={cat.slug}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="mb-20 scroll-mt-40"
            >
              <div className="mb-8 flex items-baseline justify-between border-b border-charcoal/10 pb-4">
                <h2 className="font-display text-3xl font-light text-charcoal sm:text-4xl">
                  {cat.name}
                </h2>
                <span className="text-xs uppercase tracking-wide2 text-espresso/40">
                  {cat.items.length}{' '}
                  {cat.items.length === 1 ? 'dish' : 'dishes'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-x-5 gap-y-12 md:grid-cols-3 lg:grid-cols-4">
                {cat.items.map((dish, i) => (
                  <DishCard key={dish.id} dish={dish} index={i} />
                ))}
              </div>
            </motion.section>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

function chip(activeState: boolean) {
  return [
    'whitespace-nowrap px-4 py-1.5 text-[11px] font-medium uppercase tracking-wide2 transition-colors',
    activeState
      ? 'bg-charcoal text-ivory'
      : 'bg-transparent text-espresso/60 hover:text-charcoal',
  ].join(' ');
}
