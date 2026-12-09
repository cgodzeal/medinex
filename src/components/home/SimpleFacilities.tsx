import { ArrowUpRight, Eye, FlaskConical, Hospital, Pill, Smile, Stethoscope } from 'lucide-react';
import { FACILITY_PORTAL_URL, PATIENT_PORTAL_URL } from '@/lib/contact-links';

const facilities = [
  { icon: Hospital, label: 'Hospitals' },
  { icon: Stethoscope, label: 'Clinics' },
  { icon: Pill, label: 'Pharmacies' },
  { icon: FlaskConical, label: 'Laboratories' },
  { icon: Smile, label: 'Dental clinics' },
  { icon: Eye, label: 'Eye clinics' },
];

const SimpleFacilities = () => (
  <section className="bg-background py-16 sm:py-24">
    <div className="container-responsive">
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase text-primary">Built for care providers</p>
        <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
          One health data infrastructure for every facility.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          Bring your teams, records and patient workflows onto a shared foundation, whether you provide primary, diagnostic or specialist care.
        </p>
      </div>

      <div className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {facilities.map(({ icon: Icon, label }) => (
          <a
            key={label}
            href={FACILITY_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-20 items-center gap-3 rounded-lg border border-border bg-card px-4 py-4 transition-colors hover:border-primary/40 hover:bg-secondary/20 sm:px-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-secondary/20 text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="font-display text-sm font-semibold text-foreground sm:text-base">{label}</span>
            <ArrowUpRight className="ml-auto h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" aria-hidden="true" />
          </a>
        ))}
      </div>

      <div className="mx-auto mt-10 flex max-w-4xl flex-col gap-4 rounded-lg border border-border bg-secondary/25 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
        <div>
          <p className="font-mono text-xs uppercase text-primary">For patients</p>
          <h3 className="font-display mt-2 text-xl font-semibold text-foreground sm:text-2xl">Keep your health record close.</h3>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
            Access your personal health record and connect with facilities on Medinex.
          </p>
        </div>
        <a
          href={PATIENT_PORTAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
        >
          Patient portal <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  </section>
);

export default SimpleFacilities;