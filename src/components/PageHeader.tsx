import Reveal from '@/components/Reveal';

export default function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
}) {
  return (
    <header className="relative overflow-hidden bg-charcoal pb-16 pt-36 text-ivory sm:pb-24 sm:pt-44">
      <div className="absolute inset-0 bg-[radial-gradient(110%_120%_at_20%_0%,#3a2c22_0%,#1a1613_60%)]" />
      <div className="container-capri relative">
        <Reveal>
          <p className="eyebrow text-gold">{eyebrow}</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-5 max-w-4xl font-display text-5xl font-light leading-[1.02] tracking-[-0.01em] sm:text-7xl">
            {title}
          </h1>
        </Reveal>
        {intro && (
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70 sm:text-lg">
              {intro}
            </p>
          </Reveal>
        )}
      </div>
    </header>
  );
}
