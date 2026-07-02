import { ArrowUpRight, Shield, Activity, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';
const PATIENT_URL = 'https://hospitalrecords.lovable.app/patient/auth';

const Hero = () => {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Editorial grid backdrop */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:64px_64px] opacity-40 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <div className="absolute -top-32 -right-32 w-[520px] h-[520px] rounded-full bg-secondary/15 blur-[120px]" />
        <div className="absolute top-1/3 -left-40 w-[420px] h-[420px] rounded-full bg-accent/15 blur-[120px]" />
      </div>

      <div className="relative container-responsive pt-12 sm:pt-16 pb-20 sm:pb-28">
        {/* Editorial headline */}
        <div className="grid grid-cols-12 gap-6 sm:gap-10 mt-8 sm:mt-12">
          <div className="col-span-12 lg:col-span-8">
            <span className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.25em] text-secondary">
              <Layers className="h-3.5 w-3.5" /> The infrastructure layer for healthcare
            </span>
            <h1 className="font-display mt-6 text-[clamp(2.5rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-[-0.03em] text-foreground">
              Everyone is building
              <br />
              <span className="italic font-normal text-muted-foreground">healthcare products.</span>
              <br />
              We're building the{' '}
              <span className="relative inline-block">
                infrastructure
                <span className="absolute -bottom-1 left-0 right-0 h-2 bg-secondary/30 -z-0" />
              </span>{' '}
              <span className="text-secondary">they'll depend on.</span>
            </h1>
          </div>

          <div className="col-span-12 lg:col-span-4 lg:pt-6 flex flex-col gap-6">
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed border-l-2 border-secondary pl-5">
              Trusted data. Secure digital identity. Interoperability. Seamless payments. One connected ecosystem for every stakeholder in African healthcare.
            </p>
          </div>
        </div>

        {/* Dual gateway CTAs */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <a
            href={FACILITY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl bg-primary text-primary-foreground p-7 sm:p-9 flex items-start justify-between gap-6 hover:shadow-2xl hover:shadow-primary/30 transition-all"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary mb-4">
                <Shield className="h-3.5 w-3.5" /> For Facilities
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                Build your facility on the layer
              </h2>
              <p className="text-primary-foreground/60 mt-3 text-sm leading-relaxed max-w-sm">
                Hospitals, pharmacies, labs and specialty clinics—plug into secure records, identity and payments.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-secondary font-semibold">
                Register now <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </div>
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-secondary/20 blur-3xl group-hover:bg-secondary/30 transition-colors" />
          </a>

          <a
            href={PATIENT_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden rounded-2xl border-2 border-foreground/10 bg-card p-7 sm:p-9 flex items-start justify-between gap-6 hover:border-secondary/40 hover:shadow-2xl hover:shadow-secondary/10 transition-all"
          >
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-secondary mb-4">
                <Activity className="h-3.5 w-3.5" /> For Patients
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-foreground">
                Lifelong access to your health story
              </h2>
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed max-w-sm">
                Own your records forever. Connect to any provider on Medinex, from any device.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-secondary font-semibold">
                Get started <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </span>
            </div>
            <div className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-accent/20 blur-3xl group-hover:bg-accent/30 transition-colors" />
          </a>
        </div>

        {/* Secondary actions */}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
          <Link to="/book-demo" className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-secondary transition-colors">
            Book a live demo <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link to="/staff-portal" className="inline-flex items-center gap-2 text-foreground font-semibold hover:text-secondary transition-colors">
            Staff portal <ArrowUpRight className="h-4 w-4" />
          </Link>
          <span className="text-muted-foreground">No onboarding fees • Free facility setup</span>
        </div>

        {/* Product preview frame */}
        <div className="mt-16 sm:mt-20 relative">
          <div className="absolute -inset-x-4 -top-4 -bottom-4 bg-gradient-to-br from-secondary/10 via-transparent to-accent/10 rounded-[2rem] blur-2xl" />
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl shadow-primary/20 bg-card">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-muted/50">
              <span className="w-3 h-3 rounded-full bg-destructive/40" />
              <span className="w-3 h-3 rounded-full bg-accent/40" />
              <span className="w-3 h-3 rounded-full bg-secondary/40" />
              <span className="ml-4 text-xs font-mono text-muted-foreground">medinex.app/dashboard</span>
            </div>
            <img src={dashboardImg} alt="Medinex hospital dashboard" className="w-full h-auto" loading="eager" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
