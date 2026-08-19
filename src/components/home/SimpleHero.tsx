import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';
const PATIENT_URL = 'https://hospitalrecords.lovable.app/patient/auth';

const SimpleHero = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* one soft purple wash, nothing else */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-secondary/10 blur-[120px]" />

      <div className="container-responsive relative pt-14 pb-16 sm:pt-24 sm:pb-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-secondary">
          Healthcare data infrastructure for Africa
        </p>

        <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.25rem,9vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-foreground">
          The record layer
          <br />
          African healthcare
          <br />
          <span className="text-secondary">will be built on.</span>
        </h1>

        <p className="mt-7 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
          Medinex is the health data infrastructure behind hospitals, clinics, pharmacies, laboratories, dental and eye clinics. One connected record, one operating layer, built for facilities that intend to scale.
        </p>


        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={FACILITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5"
          >
            Register your facility
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={PATIENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
          >
            I am a patient
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <Link to="/book-demo" className="font-medium text-foreground underline-offset-4 hover:text-secondary hover:underline">
            Book a demo
          </Link>
          <Link to="/staff-portal" className="font-medium text-foreground underline-offset-4 hover:text-secondary hover:underline">
            Staff portal
          </Link>
          <span>Free setup and staff training</span>
        </div>

        {/* credibility strip */}
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-12 sm:grid-cols-4">
          {[
            { k: '6', v: 'Facility types on one layer' },
            { k: '5', v: 'Infrastructure layers built in' },
            { k: 'NDPA', v: '2023 aligned data handling' },
            { k: '24/7', v: 'Records access for patients' },
          ].map((s) => (
            <div key={s.v} className="bg-card px-5 py-6">
              <dt className="font-display text-2xl font-semibold text-foreground sm:text-3xl">{s.k}</dt>
              <dd className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">{s.v}</dd>
            </div>
          ))}
        </dl>


        {/* single quiet product frame */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-border bg-card sm:mt-20">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-secondary/40" />
            <span className="ml-3 font-mono text-[11px] text-muted-foreground">Facility dashboard preview</span>
          </div>
          <img src={dashboardImg} alt="Medinex facility dashboard" className="w-full" loading="eager" />
        </div>
      </div>
    </section>
  );
};

export default SimpleHero;
