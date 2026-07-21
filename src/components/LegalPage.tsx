import PageHeader from '@/components/PageHeader';
import Reveal from '@/components/Reveal';

export type LegalSection = { heading: string; body: string[] };

export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <PageHeader eyebrow="Legal" title={title} intro={intro} />
      <section className="bg-ivory py-16 sm:py-24">
        <div className="container-capri max-w-3xl">
          <p className="mb-12 text-xs uppercase tracking-wide2 text-espresso/40">
            Last updated · {updated}
          </p>
          <div className="space-y-12">
            {sections.map((s, i) => (
              <Reveal key={s.heading} delay={Math.min(i * 0.03, 0.15)}>
                <div>
                  <h2 className="font-display text-2xl font-light text-charcoal">
                    {s.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {s.body.map((p, j) => (
                      <p key={j} className="leading-relaxed text-espresso/75">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-16 border-t border-charcoal/10 pt-8 text-sm text-espresso/50">
            This page is provided for general information and does not constitute
            legal advice. For specific questions, please contact us at
            hello@capripizza.ae.
          </p>
        </div>
      </section>
    </>
  );
}
