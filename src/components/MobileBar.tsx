'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { site } from '@/data/site';

// Sticky bottom action bar for mobile — quick access to the two key actions.
export default function MobileBar() {
  const pathname = usePathname();
  // Hide on flows where it would compete with the primary CTA.
  if (pathname.startsWith('/reservations')) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 border-t border-charcoal/10 bg-ivory/95 backdrop-blur-md lg:hidden">
      <a
        href={site.orderUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="py-4 text-center text-[11px] font-medium uppercase tracking-wide2 text-charcoal"
      >
        Order Online
      </a>
      <Link
        href="/reservations"
        className="bg-tomato py-4 text-center text-[11px] font-medium uppercase tracking-wide2 text-ivory"
      >
        Book a Table
      </Link>
    </div>
  );
}
