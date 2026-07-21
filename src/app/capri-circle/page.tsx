import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import Button from '@/components/Button';
import Logo from '@/components/Logo';

export const metadata: Metadata = {
  title: 'The Capri Circle — Loyalty Program',
  description:
    'Join The Capri Circle. Earn points, birthday rewards, exclusive offers, member-only events and early access to new dishes.',
  alternates: { canonical: '/capri-circle' },
};

const benefits = [
  { t: 'Earn points', d: 'Collect points on every order — in-store and online — and redeem them for the dishes you love.' },
  { t: 'Birthday rewards', d: 'A little something from our kitchen to yours, every year on your birthday.' },
  { t: 'Exclusive offers', d: 'Member-only pricing and seasonal treats you won’t find anywhere else.' },
  { t: 'Member events', d: 'Invitations to tastings, launches and evenings built for the Circle.' },
  { t: 'Early access', d: 'Be the first to taste new dishes before they reach the menu.' },
  { t: 'Priority tables', d: 'Faster booking and a warm welcome at every Capri kitchen.' },
];

export default function CapriCirclePage() {
  return (
    <>
      <PageHeader
        eyebrow="The Capri Circle"
        title={
          <>
            Join the
            <br />
            inner circle.
          </>
        }
        intro="Our loyalty program for the people who make Capri feel like home. Earn, unlock and be the first to know."
      />

      {/* Dashboard concept */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="container-capri">
          <Reveal>
            <div className="mx-auto max-w-3xl overflow-hidden border border-charcoal/10 bg-ivory shadow-xl">
              <div className="flex items-center justify-between bg-charcoal p-6 text-ivory">
                <div className="text-ivory">
                  <Logo />
                </div>
                <span className="text-[10px] uppercase tracking-luxe text-gold">
                  Member since 2026
                </span>
              </div>
              <div className="grid gap-px bg-charcoal/10 sm:grid-cols-3">
                {[
                  ['1,240', 'Points balance'],
                  ['Gold', 'Current tier'],
                  ['3', 'Rewards ready'],
                ].map(([n, l]) => (
                  <div key={l} className="bg-ivory p-6">
                    <p className="font-display text-4xl font-light text-tomato">
                      {n}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-wide2 text-espresso/50">
                      {l}
                    </p>
                  </div>
                ))}
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs text-espresso/60">
                  <span>Progress to Platinum</span>
                  <span>1,240 / 2,000</span>
                </div>
                <div className="mt-2 h-2 overflow-hidden bg-charcoal/10">
                  <div className="h-full w-[62%] bg-gradient-to-r from-tomato to-terracotta" />
                </div>
                <div className="mt-6 space-y-2">
                  {[
                    ['Free Margherita', 'Ready to redeem'],
                    ['Birthday tiramisu', 'Unlocks in June'],
                    ['Member tasting night', 'Invitation sent'],
                  ].map(([r, s]) => (
                    <div
                      key={r}
                      className="flex items-center justify-between border-b border-charcoal/8 py-3 text-sm"
                    >
                      <span className="text-charcoal">{r}</span>
                      <span className="text-espresso/50">{s}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
          <p className="mt-4 text-center text-xs uppercase tracking-wide2 text-espresso/40">
            A preview of your Capri Circle dashboard
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-capri">
          <SectionHeading
            eyebrow="Membership"
            title="Every visit gives a little back."
            align="center"
          />
          <div className="mt-14 grid gap-px overflow-hidden border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b, i) => (
              <Reveal key={b.t} delay={(i % 3) * 0.05}>
                <div className="h-full bg-ivory p-8">
                  <h3 className="font-display text-xl text-charcoal">{b.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/70">
                    {b.d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button href="/contact" variant="solid">
              Join The Capri Circle
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
