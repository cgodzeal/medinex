import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const pillars = [
  {
    n: '01',
    title: 'A market without shared rails',
    copy: 'Many care providers still rely on disconnected records and manual handoffs. Shared infrastructure reduces the need to rebuild core systems for every health product.',
  },
  {
    n: '02',
    title: 'Infrastructure economics',
    copy: 'A connected platform can support recurring facility services and digital transactions across clinical and operational workflows.',
  },
  {
    n: '03',
    title: 'One layer, many care settings',
    copy: 'Hospitals, clinics, pharmacies, laboratories, dental and eye clinics can use the same connected foundation.',
  },
  {
    n: '04',
    title: 'Network value compounds',
    copy: 'As more facilities connect, patient records and referrals can move with greater continuity across providers.',
  },
];

const InvestorThesis = () => (
  <section id="for-investors" className="scroll-mt-24 bg-secondary/25 py-16 sm:py-24">
    <div className="container-responsive">
      <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase text-primary">For investors and partners</p>
          <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            The connected data layer behind better healthcare.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Medinex is building the shared infrastructure that helps facilities coordinate care, manage operations and connect patients to services.
          </p>
          <Link to="/contact" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Investor and partnership enquiries <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
          {pillars.map((pillar) => (
            <article key={pillar.n} className="bg-card p-5 sm:p-7">
              <span className="font-mono text-xs text-primary">{pillar.n}</span>
              <h3 className="font-display mt-3 text-lg font-semibold text-foreground">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pillar.copy}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default InvestorThesis;