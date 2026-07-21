import Link from 'next/link';
import { footerNav, site } from '@/data/site';
import Logo from '@/components/Logo';

export default function Footer() {
  return (
    <footer className="relative bg-charcoal text-ivory">
      <div className="container-capri py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          <div>
            <div className="text-ivory">
              <Logo />
            </div>
            <p className="mt-6 max-w-sm font-display text-2xl font-light leading-snug text-ivory/90">
              A Taste of Italy, Crafted for the Moment.
            </p>
            <div className="mt-8 flex gap-4 text-xs uppercase tracking-wide2 text-ivory/70">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-ivory"
              >
                Instagram
              </a>
              <a
                href={site.orderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline hover:text-ivory"
              >
                Order Online
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {footerNav.map((col) => (
              <div key={col.title}>
                <h3 className="text-[11px] uppercase tracking-luxe text-tomato">
                  {col.title}
                </h3>
                <ul className="mt-5 space-y-3 text-sm text-ivory/70">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="transition-colors hover:text-ivory"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-ivory/10 pt-8 text-xs text-ivory/50 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Capri Pizza. Italian soul, reimagined.</p>
          <p className="tracking-wide2">Handmade with passion · Inspired by Italy · Made in the UAE</p>
        </div>
      </div>
    </footer>
  );
}
