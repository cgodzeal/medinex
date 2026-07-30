import { Hospital, Pill, FlaskConical, Stethoscope, Eye, Smile, UserRound, ArrowUpRight } from 'lucide-react';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';
const PATIENT_URL = 'https://hospitalrecords.lovable.app/patient/auth';

const facilities = [
  { icon: Hospital, label: 'Hospitals', tag: '01', note: 'Multi-department care' },
  { icon: Stethoscope, label: 'Clinics', tag: '02', note: 'Primary & specialty care' },
  { icon: Pill, label: 'Pharmacies', tag: '03', note: 'Dispense & verify' },
  { icon: FlaskConical, label: 'Laboratories', tag: '04', note: 'Results in real time' },
  { icon: Smile, label: 'Dental Clinics', tag: '05', note: 'Oral health workflows' },
  { icon: Eye, label: 'Eye Clinics', tag: '06', note: 'Vision & ophthalmology' },
];

const GetStartedPaths = () => {
  return (
    <section className="relative py-20 sm:py-28 bg-muted/30 overflow-hidden">
      <div className="container-responsive relative">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <span className="text-secondary font-mono text-xs tracking-[0.2em] uppercase">// Who we support</span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold text-foreground mt-4 leading-[1.05] tracking-tight">
              One data infrastructure. Every type of facility.
            </h2>
          </div>
          <p className="text-muted-foreground max-w-sm">
            Hospitals, clinics, pharmacies, laboratories, dental and eye clinics all run on the same connected record. Patients own their copy.
          </p>
        </div>


        {/* Facility grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {facilities.map((f) => (
            <a
              key={f.label}
              href={FACILITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative rounded-2xl bg-card border border-border p-5 sm:p-6 hover:border-secondary/50 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-8 sm:mb-12">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-colors">
                  <f.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs text-muted-foreground">{f.tag}</span>
              </div>
              <h3 className="font-display text-base sm:text-lg font-semibold text-foreground">{f.label}</h3>
              <p className="text-xs text-muted-foreground mt-1">{f.note}</p>
              <ArrowUpRight className="absolute top-5 right-5 h-4 w-4 text-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          ))}
        </div>

        {/* Patient gateway full-width */}
        <a
          href={PATIENT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-4 sm:mt-5 relative block rounded-2xl bg-primary text-primary-foreground p-7 sm:p-9 overflow-hidden hover:shadow-2xl hover:shadow-primary/30 transition-all"
        >
          <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-secondary/30 blur-3xl group-hover:bg-secondary/40 transition-colors" />
          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-primary-foreground/10 border border-primary-foreground/20 flex items-center justify-center">
                <UserRound className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <div className="font-mono text-xs uppercase tracking-wider text-secondary mb-1">For Patients · 07</div>
                <h3 className="font-display text-xl sm:text-2xl font-bold">Start your personal health record</h3>
                <p className="text-primary-foreground/60 text-sm mt-1 max-w-md">Free, secure and yours forever. Connect to any facility on Medinex.</p>
              </div>
            </div>
            <span className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground px-5 py-3 rounded-xl font-semibold shrink-0 group-hover:translate-x-1 transition-transform">
              Get started <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </a>
      </div>
    </section>
  );
};

export default GetStartedPaths;
