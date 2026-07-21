import Reveal from '@/components/Reveal';
import clsx from 'clsx';

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  light = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={clsx(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {eyebrow && (
        <Reveal>
          <p className="eyebrow">{eyebrow}</p>
        </Reveal>
      )}
      <Reveal delay={0.05}>
        <h2
          className={clsx(
            'mt-4 font-display text-4xl font-light leading-[1.05] tracking-[-0.01em] sm:text-5xl',
            light ? 'text-ivory' : 'text-charcoal'
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <p
            className={clsx(
              'mt-5 text-base leading-relaxed sm:text-lg',
              light ? 'text-ivory/70' : 'text-espresso/70'
            )}
          >
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}
