import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';
const PATIENT_URL = 'https://hospitalrecords.lovable.app/patient/auth';

const stats = [
  { k: '6', v: 'Facility types on one layer' },
  { k: '5', v: 'Infrastructure layers built in' },
  { k: 'NDPA', v: '2023 aligned data handling' },
  { k: '24/7', v: 'Records access for patients' },
];

const SimpleHero = () => {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* ambient purple light */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-[380px] w-[380px] rounded-full bg-secondary/30 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 top-40 h-[420px] w-[420px] rounded-full bg-accent/20 blur-[150px]" />
      <div className="hero-grid pointer-events-none absolute inset-0 opacity-[0.09]" />

      <div className="container-responsive relative pt-14 pb-0 sm:pt-24">
        <div className="grid items-end gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary-foreground/15 bg-primary-foreground/5 px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.28em] text-secondary sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
              Health data infrastructure for Africa
            </span>

            <h1 className="font-display mt-7 text-[clamp(2.35rem,9vw,4.9rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
              The record layer
              <br />
              African healthcare
              <br />
              <span className="bg-gradient-to-r from-secondary via-accent to-secondary bg-clip-text text-transparent">
                will be built on.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-base leading-relaxed text-primary-foreground/70 sm:text-lg">
              Medinex is the health data infrastructure behind hospitals, clinics, pharmacies, laboratories, dental and
              eye clinics. One connected record, one operating layer, built for facilities that intend to scale.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-secondary-foreground shadow-lg shadow-secondary/25 transition-transform hover:-translate-y-0.5"
              >
                Register your facility
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PATIENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/25 bg-primary-foreground/5 px-7 py-4 text-sm font-semibold text-primary-foreground backdrop-blur transition-colors hover:border-secondary/60 hover:text-secondary"
              >
                I am a patient
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-primary-foreground/50">
              <a href={FACILITY_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-secondary underline-offset-4 hover:underline">
                Facility sign in
              </a>
              <Link to="/book-demo" className="font-medium text-primary-foreground underline-offset-4 hover:text-secondary hover:underline">
                Book a demo
              </Link>
              <Link to="/staff-portal" className="font-medium text-primary-foreground underline-offset-4 hover:text-secondary hover:underline">
                Staff portal
              </Link>
              <span>Free setup and staff training</span>
            </div>

            <div className="mt-8 inline-flex rounded-full border border-primary-foreground/15 bg-primary-foreground/5 p-1 text-xs font-semibold sm:text-sm">
              <a href="#for-facilities" className="rounded-full bg-secondary px-4 py-2 text-secondary-foreground">For facilities</a>
              <a href="#for-investors" className="rounded-full px-4 py-2 text-primary-foreground/80 hover:text-secondary">For investors</a>
            </div>
          </div>

          {/* credibility rail */}
          <dl className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-primary-foreground/10 lg:border-t lg:border-primary-foreground/10">
            {stats.map((s) => (
              <div
                key={s.v}
                className="rounded-2xl border border-primary-foreground/10 bg-primary-foreground/[0.04] px-5 py-5 backdrop-blur lg:rounded-none lg:border-0 lg:bg-transparent lg:px-0 lg:py-5"
              >
                <dt className="font-display text-2xl font-semibold text-secondary sm:text-3xl">{s.k}</dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-primary-foreground/60 sm:text-sm">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* product frame lifted over the fold */}
        <div className="relative mt-14 sm:mt-20">
          <div className="overflow-hidden rounded-t-3xl border border-primary-foreground/10 bg-card shadow-2xl">
            <div className="flex items-center gap-2 border-b border-border bg-muted/60 px-4 py-3">
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-secondary/50" />
              <span className="ml-3 font-mono text-[11px] text-muted-foreground">Facility dashboard preview</span>
            </div>
            <img src={dashboardImg} alt="Medinex facility dashboard" className="w-full" loading="eager" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleHero;
