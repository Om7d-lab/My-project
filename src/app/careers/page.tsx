import type { Metadata } from 'next';
import PageHeader from '@/components/PageHeader';
import SectionHeading from '@/components/SectionHeading';
import Reveal from '@/components/Reveal';
import { Input, Textarea, Select } from '@/components/form/Field';
import Button from '@/components/Button';
import { locations } from '@/data/locations';

export const metadata: Metadata = {
  title: 'Careers — Join the Capri Family',
  description:
    'Join Capri Pizza. We’re hiring pizzaiolos, kitchen team, servers and managers across our Italian kitchens in the UAE.',
  alternates: { canonical: '/careers' },
};

const roles = [
  { title: 'Pizzaiolo', type: 'Full-time', where: 'All locations' },
  { title: 'Kitchen Team', type: 'Full-time', where: 'Abu Dhabi · Sharjah · Ajman' },
  { title: 'Server / Host', type: 'Full-time', where: 'Khalifa City · Al Shamkha' },
  { title: 'Shift Supervisor', type: 'Full-time', where: 'Ajman' },
  { title: 'Delivery Rider', type: 'Full-time', where: 'All locations' },
];

const values = [
  ['Craft over shortcuts', 'We do the slow, careful things properly.'],
  ['Warmth as standard', 'Hospitality is not a department — it’s everyone.'],
  ['Room to grow', 'We promote from within and teach as we go.'],
];

export default function CareersPage() {
  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title={
          <>
            Build something
            <br />
            worth tasting.
          </>
        }
        intro="We’re a growing Italian kitchen with room for people who care about food and the people they serve."
      />

      <section className="bg-ivory py-20 sm:py-28">
        <div className="container-capri">
          <div className="grid gap-8 sm:grid-cols-3">
            {values.map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.05}>
                <div className="border-t-2 border-tomato pt-5">
                  <h3 className="font-display text-2xl font-light text-charcoal">
                    {t}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-espresso/70">
                    {d}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 sm:py-28">
        <div className="container-capri">
          <SectionHeading eyebrow="Open Roles" title="Where you might fit." />
          <div className="mt-10 divide-y divide-charcoal/10 border-y border-charcoal/10">
            {roles.map((r, i) => (
              <Reveal key={r.title} delay={i * 0.04}>
                <div className="flex flex-col gap-2 py-6 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="font-display text-2xl font-light text-charcoal">
                      {r.title}
                    </h3>
                    <p className="text-sm text-espresso/60">{r.where}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className="text-[11px] uppercase tracking-wide2 text-espresso/50">
                      {r.type}
                    </span>
                    <a
                      href="#apply"
                      className="link-underline text-xs uppercase tracking-wide2 text-tomato"
                    >
                      Apply →
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-ivory py-20 sm:py-28">
        <div className="container-capri grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <SectionHeading
            eyebrow="Apply"
            title="Introduce yourself."
            intro="Tell us who you are and where you’d like to work. We read every application."
          />
          <form className="grid gap-6 sm:grid-cols-2">
            <Input label="Full name" id="c-name" required />
            <Input label="Phone" id="c-phone" type="tel" required />
            <Input label="Email" id="c-email" type="email" required />
            <Select label="Role" id="c-role" defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {roles.map((r) => (
                <option key={r.title}>{r.title}</option>
              ))}
            </Select>
            <Select label="Preferred location" id="c-loc" defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {locations.map((l) => (
                <option key={l.id}>{l.name.replace('Capri Pizza — ', '')}</option>
              ))}
            </Select>
            <Input label="Years of experience" id="c-exp" type="number" min={0} />
            <div className="sm:col-span-2">
              <Textarea
                label="A little about you"
                id="c-about"
                rows={4}
                placeholder="What do you love about food and hospitality?"
              />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" variant="solid">
                Submit Application
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
