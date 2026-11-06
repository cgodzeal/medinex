import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const pillars = [
  {
    n: '01',
    title: 'A market without rails',
    copy: 'Most African facilities still run on paper. Every new health product has to rebuild records, identity and payments from zero.',
  },
  {
    n: '02',
    title: 'Infrastructure economics',
    copy: 'We monetise per facility subscriptions and transaction flow, not one off software sales. Every facility added deepens the network.',
  },
  {
    n: '03',
    title: 'Multi vertical from day one',
    copy: 'Hospitals, clinics, pharmacies, laboratories, dental and eye clinics run on the same layer, so expansion does not need a new product.',
  },
  {
    n: '04',
    title: 'Defensible by data gravity',
    copy: 'Longitudinal patient records, verified identity and interoperability compound. The longer the network runs, the harder it is to replace.',
  },
];

const InvestorThesis = () => {
  return (
    <section id="for-investors" className="scroll-mt-20 bg-primary py-16 text-primary-foreground sm:py-24">
      <div className="container-responsive">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-secondary">The thesis</p>
          <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.06] tracking-tight sm:text-4xl">
            Health data infrastructure is the largest unbuilt asset in African healthcare.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
            Care, insurance, diagnostics and digital health all depend on records that move. We are building the layer they will depend on.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-primary-foreground/15 bg-primary-foreground/10 sm:mt-14 sm:grid-cols-2">
          {pillars.map((p) => (
            <article key={p.n} className="bg-primary p-6 sm:p-8">
              <span className="font-mono text-xs text-secondary">{p.n}</span>
              <h3 className="font-display mt-4 text-lg font-semibold sm:text-xl">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-primary-foreground/65">{p.copy}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            to="/contact"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5"
          >
            Talk to the founding team <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            to="/about"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-7 py-4 text-sm font-semibold text-primary-foreground transition-colors hover:border-secondary/60 hover:text-secondary"
          >
            Read our approach <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default InvestorThesis;
