import { useState } from 'react';
import { ArrowUpRight, ClipboardCheck, Stethoscope, FlaskConical, Pill, Receipt } from 'lucide-react';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';

const steps = [
  {
    icon: ClipboardCheck,
    label: 'Front desk',
    title: 'Find any patient in seconds',
    copy: 'Search by phone number or Medinex ID, capture vitals and open a visit. No more lost folders or duplicate cards.',
    points: ['Digital registration', 'Queue and appointment view', 'Vitals capture'],
  },
  {
    icon: Stethoscope,
    label: 'Consultation',
    title: 'Notes, diagnosis and orders in one screen',
    copy: 'Doctors see full history, write notes and send lab requests or prescriptions with one click.',
    points: ['Complete patient history', 'E-prescriptions', 'Lab requests and referrals'],
  },
  {
    icon: FlaskConical,
    label: 'Laboratory',
    title: 'Results go straight to the doctor',
    copy: 'Requests arrive instantly, results are recorded once and appear on the doctor and patient screens.',
    points: ['Request tracking', 'Result templates', 'Patient result access'],
  },
  {
    icon: Pill,
    label: 'Pharmacy',
    title: 'Every tablet accounted for',
    copy: 'Prescriptions reduce stock automatically. Track batches, expiry dates and reorder levels in real time.',
    points: ['Live inventory', 'Expiry alerts', 'Dispensing records'],
  },
  {
    icon: Receipt,
    label: 'Billing',
    title: 'Nothing leaves unbilled',
    copy: 'Consultation, lab and drug charges join one invoice before discharge, with cash, POS and HMO records.',
    points: ['Unified invoices', 'HMO claims', 'Daily revenue reports'],
  },
];

const rollout = [
  { k: 'Day 1', v: 'Facility setup, departments and staff roles' },
  { k: 'Day 1', v: 'Role based staff training, free of charge' },
  { k: 'Day 2', v: 'Live, assisted go-live with onboarding support' },
  { k: 'Always', v: 'Runs on your existing laptops, tablets and phones' },
];

const FacilityWorkflow = () => {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;

  return (
    <section id="for-facilities" className="scroll-mt-20 bg-background py-16 sm:py-24">
      <div className="container-responsive">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-accent">For healthcare facilities</p>
          <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
            One patient journey. Every department connected.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            See how a visit moves through your facility on Medinex, from the front desk to the final receipt.
          </p>
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2" role="tablist">
          {steps.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${
                active === i
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-border bg-card text-muted-foreground hover:border-accent/50 hover:text-foreground'
              }`}
            >
              <span className="font-mono text-[10px] text-secondary">0{i + 1}</span>
              {s.label}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <article className="relative overflow-hidden rounded-3xl border border-border bg-card p-6 sm:p-10">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-secondary/15 blur-3xl" />
            <div className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-secondary">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-6 text-2xl font-semibold text-foreground sm:text-3xl">{step.title}</h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">{step.copy}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {step.points.map((p) => (
                  <li key={p} className="rounded-full bg-muted px-3 py-1.5 text-xs font-medium text-foreground sm:text-sm">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </article>

          <aside className="rounded-3xl bg-primary p-6 text-primary-foreground sm:p-8">
            <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-secondary">Go live in 48 hours</p>
            <ol className="mt-6 space-y-5">
              {rollout.map((r) => (
                <li key={r.v} className="flex gap-4">
                  <span className="w-14 shrink-0 font-display text-sm font-semibold text-secondary">{r.k}</span>
                  <span className="text-sm leading-relaxed text-primary-foreground/75">{r.v}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground"
              >
                Register facility <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-primary-foreground/25 px-5 py-3 text-sm font-semibold hover:border-secondary hover:text-secondary"
              >
                Sign in <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default FacilityWorkflow;
