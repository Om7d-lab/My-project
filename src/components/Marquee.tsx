'use client';

const items = [
  'Slow-proofed dough',
  'San Marzano-style tomato',
  'Fior di latte',
  'Fresh basil',
  'Wood-fired soul',
  'Made by hand',
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-ivory/10 bg-charcoal py-5">
      <div className="flex whitespace-nowrap">
        {[0, 1].map((dup) => (
          <div
            key={dup}
            className="flex shrink-0 animate-[marquee_28s_linear_infinite] items-center"
            aria-hidden={dup === 1}
          >
            {items.map((t, i) => (
              <span
                key={`${dup}-${i}`}
                className="mx-8 flex items-center gap-8 font-display text-2xl font-light italic text-ivory/80 sm:text-3xl"
              >
                {t}
                <span className="text-tomato">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <style jsx>{`
        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-100%);
          }
        }
      `}</style>
    </div>
  );
}
