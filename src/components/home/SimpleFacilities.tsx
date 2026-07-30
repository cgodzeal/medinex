import { Hospital, Stethoscope, Pill, FlaskConical, Smile, Eye, ArrowUpRight } from 'lucide-react';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';
const PATIENT_URL = 'https://hospitalrecords.lovable.app/patient/auth';

const facilities = [
  { icon: Hospital, label: 'Hospitals' },
  { icon: Stethoscope, label: 'Clinics' },
  { icon: Pill, label: 'Pharmacies' },
  { icon: FlaskConical, label: 'Laboratories' },
  { icon: Smile, label: 'Dental clinics' },
  { icon: Eye, label: 'Eye clinics' },
];

const SimpleFacilities = () => {
  return (
    <section className="bg-muted/40 py-16 sm:py-24">
      <div className="container-responsive">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-secondary">Who runs on Medinex</p>
          <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
            One infrastructure. Every type of facility.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-3 sm:gap-4">
          {facilities.map((f) => (
            <a
              key={f.label}
              href={FACILITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-2xl border border-border bg-card px-5 py-6 transition-colors hover:border-secondary/50"
            >
              <f.icon className="h-5 w-5 shrink-0 text-secondary" />
              <span className="font-display text-sm font-semibold text-foreground sm:text-base">{f.label}</span>
              <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>

        <a
          href={PATIENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 flex flex-col gap-5 rounded-2xl bg-primary p-7 text-primary-foreground transition-shadow hover:shadow-xl sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-secondary">For patients</p>
            <h3 className="font-display mt-3 text-xl font-semibold sm:text-2xl">Start your personal health record</h3>
            <p className="mt-2 max-w-md text-sm text-primary-foreground/60">
              Free, secure and yours forever. Connect to any facility on Medinex.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 rounded-full bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground transition-transform group-hover:translate-x-1">
            Get started <ArrowUpRight className="h-4 w-4" />
          </span>
        </a>
      </div>
    </section>
  );
};

export default SimpleFacilities;
