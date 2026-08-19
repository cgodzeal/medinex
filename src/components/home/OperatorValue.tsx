import { Link } from 'react-router-dom';
import { ArrowUpRight, ClipboardList, Wallet, ShieldCheck, LineChart } from 'lucide-react';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';

const outcomes = [
  {
    icon: ClipboardList,
    title: 'Shorter patient turnaround',
    copy: 'Records, results and referrals in one place, so staff stop hunting for files and start seeing patients.',
  },
  {
    icon: Wallet,
    title: 'Revenue you can see',
    copy: 'Billing, inventory and claims tied to the same record, so leakage and stock loss stop hiding in paperwork.',
  },
  {
    icon: LineChart,
    title: 'Decisions backed by data',
    copy: 'Live dashboards on visits, revenue, staff performance and stock, ready for board and owner reporting.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance by default',
    copy: 'Role based access, audit trails and NDPA 2023 aligned data handling built into every workflow.',
  },
];

const OperatorValue = () => {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-responsive">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-secondary">For owners and administrators</p>
          <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
            Run a tighter facility on infrastructure you do not have to build.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Medinex replaces paper files, disconnected spreadsheets and standalone software with one operating layer for clinical, financial and administrative work.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2">
          {outcomes.map((o) => (
            <article
              key={o.title}
              className="rounded-2xl border border-border bg-card p-6 transition-colors hover:border-secondary/50 sm:p-8"
            >
              <o.icon className="h-5 w-5 text-secondary" />
              <h3 className="font-display mt-5 text-lg font-semibold text-foreground sm:text-xl">{o.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{o.copy}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={FACILITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5"
          >
            Register your facility <ArrowUpRight className="h-4 w-4" />
          </a>
          <Link
            to="/pricing"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
          >
            See plans and pricing <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default OperatorValue;
