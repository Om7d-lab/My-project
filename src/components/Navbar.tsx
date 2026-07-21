'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import clsx from 'clsx';
import { primaryNav, site } from '@/data/site';
import Logo from '@/components/Logo';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const onHome = pathname === '/';
  const dark = onHome && !scrolled && !open;

  return (
    <>
      <header
        className={clsx(
          'fixed inset-x-0 top-0 z-[70] transition-colors duration-500 ease-capri',
          scrolled || open
            ? 'bg-ivory/90 backdrop-blur-md shadow-[0_1px_0_rgba(26,22,19,0.08)]'
            : 'bg-transparent'
        )}
      >
        <nav className="container-capri flex h-[68px] items-center justify-between md:h-20">
          <Link
            href="/"
            aria-label="Capri Pizza home"
            className={clsx(
              'transition-colors',
              dark ? 'text-ivory' : 'text-charcoal'
            )}
          >
            <Logo />
          </Link>

          <ul
            className={clsx(
              'hidden items-center gap-8 text-xs font-medium uppercase tracking-wide2 lg:flex',
              dark ? 'text-ivory/90' : 'text-charcoal/80'
            )}
          >
            {primaryNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={clsx(
                    'link-underline transition-colors hover:text-tomato',
                    pathname.startsWith(item.href) && 'text-tomato'
                  )}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href={site.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden bg-tomato px-5 py-2.5 text-[11px] font-medium uppercase tracking-wide2 text-ivory transition-colors hover:bg-tomato-deep md:inline-block"
            >
              Order Online
            </a>
            <button
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className={clsx(
                'flex h-10 w-10 flex-col items-center justify-center gap-[5px] lg:hidden',
                dark ? 'text-ivory' : 'text-charcoal'
              )}
            >
              <span
                className={clsx(
                  'h-px w-6 bg-current transition-transform duration-300',
                  open && 'translate-y-[3px] rotate-45'
                )}
              />
              <span
                className={clsx(
                  'h-px w-6 bg-current transition-transform duration-300',
                  open && '-translate-y-[3px] -rotate-45'
                )}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[65] bg-ivory lg:hidden"
          >
            <div className="container-capri flex h-full flex-col justify-center pt-20">
              <ul className="space-y-2">
                {[{ label: 'Home', href: '/' }, ...primaryNav].map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 + i * 0.06 }}
                  >
                    <Link
                      href={item.href}
                      className="font-display text-5xl font-light text-charcoal transition-colors hover:text-tomato sm:text-6xl"
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div className="mt-12 flex flex-wrap gap-4">
                <a
                  href={site.orderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-tomato px-6 py-3 text-xs font-medium uppercase tracking-wide2 text-ivory"
                >
                  Order Online
                </a>
                <Link
                  href="/reservations"
                  className="border border-charcoal/30 px-6 py-3 text-xs font-medium uppercase tracking-wide2"
                >
                  Book a Table
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
