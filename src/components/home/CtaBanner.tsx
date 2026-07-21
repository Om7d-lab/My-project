import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import { site } from '@/data/site';

export default function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-charcoal py-28 text-ivory sm:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_120%,#3a2c22_0%,#1a1613_60%)]" />
      <div className="container-capri relative text-center">
        <Reveal>
          <p className="eyebrow text-gold">The table is set</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-5xl font-light leading-[1.02] sm:text-7xl">
            You should really
            <br />
            <span className="italic text-tomato">try this place.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-md text-ivory/70">
            Order in, book a table, or simply find the Capri kitchen closest to
            you. Italy is a few minutes away.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button href={site.orderUrl} external variant="solid">
              Order Online
            </Button>
            <Button href="/reservations" variant="light">
              Book a Table
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
