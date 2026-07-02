import { ArrowUpRight, Database, Fingerprint, Network, CreditCard, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';

const layers = [
  { icon: Database, tag: 'L1', title: 'Trusted health data', copy: 'A single source of truth for every clinical event, across every provider.' },
  { icon: Fingerprint, tag: 'L2', title: 'Secure digital identity', copy: 'Verified identity for patients, clinicians and facilities—portable and permissioned.' },
  { icon: Network, tag: 'L3', title: 'True interoperability', copy: 'Records, referrals and results flow between hospitals, pharmacies and labs.' },
  { icon: CreditCard, tag: 'L4', title: 'Seamless healthcare payments', copy: 'Billing, insurance claims and out-of-pocket payments settled in one flow.' },
  { icon: HeartPulse, tag: 'L5', title: 'Lifelong patient access', copy: 'Patients keep their full history—readable, shareable and theirs forever.' },
];

const manifesto = [
  'Better care.',
  'Smarter decisions.',
  'Faster innovation.',
  'Stronger healthcare systems.',
];

const Manifesto = () => {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-1/4 w-[420px] h-[420px] rounded-full bg-secondary/10 blur-[140px]" />
      </div>

      <div className="container-responsive relative">
        {/* Manifesto lead */}
        <div className="grid grid-cols-12 gap-6 sm:gap-10">
          <div className="col-span-12 lg:col-span-5">
            <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary">
              // 01 &nbsp;/&nbsp; Why infrastructure
            </span>
            <h2 className="font-display mt-5 text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.02] tracking-tight text-foreground">
              The biggest challenge in healthcare isn't a lack of{' '}
              <span className="italic font-normal text-muted-foreground">innovation.</span>
              <br />
              It's the lack of the right <span className="text-secondary">foundation.</span>
            </h2>
          </div>

          <div className="col-span-12 lg:col-span-6 lg:col-start-7 space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed">
            <p>
              Healthcare needs trusted data, secure digital identity, interoperability, seamless payments, and the technology that connects every stakeholder into one ecosystem.
            </p>
            <p>Without that foundation, innovation remains fragmented.</p>
            <p className="text-foreground font-medium">
              At Medinex Health, we're not building just another healthcare app. We're building the infrastructure layer that powers healthcare.
            </p>
          </div>
        </div>

        {/* Layer stack */}
        <div className="mt-20 sm:mt-28">
          <div className="flex items-end justify-between mb-8">
            <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary">
              // 02 &nbsp;/&nbsp; The stack
            </span>
            <span className="hidden sm:block font-mono text-[11px] tracking-[0.3em] uppercase text-muted-foreground/70">
              5 layers · 1 ecosystem
            </span>
          </div>

          <div className="border-t border-border">
            {layers.map((l) => (
              <div
                key={l.tag}
                className="group grid grid-cols-12 gap-4 sm:gap-8 py-6 sm:py-8 border-b border-border hover:bg-muted/30 transition-colors"
              >
                <div className="col-span-2 sm:col-span-1 font-mono text-xs text-muted-foreground pt-1">{l.tag}</div>
                <div className="col-span-10 sm:col-span-4 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary shrink-0 group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                    <l.icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground pt-1.5">{l.title}</h3>
                </div>
                <p className="col-span-12 sm:col-span-7 text-sm sm:text-base text-muted-foreground leading-relaxed sm:pt-2">
                  {l.copy}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Invisible but essential */}
        <div className="mt-24 sm:mt-32 grid grid-cols-12 gap-6 sm:gap-10 items-start">
          <div className="col-span-12 lg:col-span-6">
            <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary">
              // 03 &nbsp;/&nbsp; Invisible, essential
            </span>
            <p className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.1] tracking-tight text-foreground">
              Infrastructure isn't flashy.
              <br />
              <span className="text-muted-foreground italic font-normal">Most people will never see it.</span>
              <br />
              But everyone will <span className="text-secondary">benefit from it.</span>
            </p>
          </div>

          <div className="col-span-12 lg:col-span-5 lg:col-start-8">
            <ul className="divide-y divide-border border-y border-border">
              {manifesto.map((m, i) => (
                <li key={m} className="flex items-baseline gap-6 py-5">
                  <span className="font-mono text-xs text-muted-foreground w-6">0{i + 1}</span>
                  <span className="font-display text-xl sm:text-2xl font-medium text-foreground">{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Built for */}
        <div className="mt-24 sm:mt-32">
          <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary">
            // 04 &nbsp;/&nbsp; Built for everyone in the loop
          </span>
          <div className="mt-6 flex flex-wrap gap-2 sm:gap-3">
            {['Healthcare providers', 'Insurers', 'Researchers', 'Governments', 'Innovators', 'Patients'].map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full border border-border text-sm font-medium text-foreground hover:border-secondary hover:text-secondary transition-colors"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Closing CTA */}
        <div className="mt-24 sm:mt-32 relative overflow-hidden rounded-3xl bg-primary text-primary-foreground p-10 sm:p-16">
          <div className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-secondary/25 blur-3xl" />
          <div className="relative grid grid-cols-12 gap-6 sm:gap-10 items-end">
            <div className="col-span-12 lg:col-span-8">
              <span className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary">
                // 05 &nbsp;/&nbsp; The work ahead
              </span>
              <h3 className="mt-5 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold leading-[1.05] tracking-tight">
                Building infrastructure is difficult. It takes trust, patience and relentless execution.
              </h3>
              <p className="mt-5 text-primary-foreground/70 max-w-2xl">
                If we get it right, we won't just build a company. We'll help build the foundation for the future of healthcare in Nigeria and across Africa. And we're just getting started.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-4 flex flex-col gap-3">
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-between gap-3 bg-secondary text-secondary-foreground px-6 py-4 rounded-xl font-semibold hover:opacity-95 transition-all"
              >
                Register your facility
                <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
              <Link
                to="/book-demo"
                className="group inline-flex items-center justify-between gap-3 border border-primary-foreground/20 text-primary-foreground px-6 py-4 rounded-xl font-semibold hover:bg-primary-foreground/5 transition-all"
              >
                Book a live demo
                <ArrowUpRight className="h-5 w-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
              <Link
                to="/staff-portal"
                className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors inline-flex items-center gap-2 pl-1"
              >
                Staff portal access <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Manifesto;
