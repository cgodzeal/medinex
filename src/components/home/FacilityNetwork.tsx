import { ArrowUpRight, Building2, ClipboardCheck, Network } from 'lucide-react';
import { FACILITY_PORTAL_URL } from '@/lib/contact-links';

const benefits = [
  {
    icon: Network,
    title: 'Connect with other care providers',
    copy: 'Build relationships with hospitals, clinics, laboratories, pharmacies, dental and eye clinics on a shared health data network.',
  },
  {
    icon: Building2,
    title: 'Become a referral destination',
    copy: 'Help referring facilities find the services your team offers, so patients can reach the right care and specialist support.',
  },
  {
    icon: ClipboardCheck,
    title: 'Keep care moving between facilities',
    copy: 'Make referrals with the context providers need to continue care, while respecting patient consent and privacy.',
  },
];

const FacilityNetwork = () => (
  <section id="facility-network" className="scroll-mt-24 bg-secondary/30 py-16 sm:py-24">
    <div className="container-responsive">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-end lg:gap-16">
        <div className="max-w-xl">
          <p className="font-mono text-xs uppercase text-primary">A connected care network</p>
          <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
            Connect with facilities. Help more patients find your care.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground">
            Medinex helps healthcare facilities connect across care settings, refer patients to the right services, and support a more informed handover.
          </p>
          <a
            href={FACILITY_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Join the facility network <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="divide-y divide-border border-y border-border">
          {benefits.map(({ icon: Icon, title, copy }, index) => (
            <article key={title} className="flex gap-4 py-5 sm:gap-5 sm:py-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-card text-primary">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-mono text-xs text-primary">0{index + 1}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-foreground">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{copy}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default FacilityNetwork;