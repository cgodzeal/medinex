import { Building2, Heart, Smartphone } from 'lucide-react';

const FACILITY_URL = "https://hospitalrecords.lovable.app/auth";
const PATIENT_URL = "https://hospitalrecords.lovable.app/patient/auth";

const DownloadApps = () => {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container-responsive">
        <div className="text-center mb-14">
          <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Download</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 leading-tight">
            Get Medinex on Your Device
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Choose the app that fits your role. Install it directly to your phone for quick, secure access.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto">
          {/* Facility App */}
          <div className="relative group rounded-2xl border-2 border-secondary/30 bg-card p-8 sm:p-10 hover:border-secondary/60 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-secondary rounded-t-2xl" />
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Building2 className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">Facility App</h3>
                <p className="text-sm text-muted-foreground">For hospitals, clinics, and staff</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Manage patients, records, staff, billing, and hospital operations from your mobile device.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-3 bg-foreground text-background px-5 py-3.5 rounded-xl hover:opacity-90 transition-all font-medium text-sm"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M17.523 2.047a.666.666 0 0 0-.32.087L3.67 10.453a.665.665 0 0 0 0 1.094l13.533 8.32a.666.666 0 0 0 1.007-.57V2.703a.667.667 0 0 0-.687-.656zM7.39 12 16.2 4.8v14.4L7.39 12z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] opacity-70 leading-none">GET IT ON</div>
                  <div className="text-sm font-semibold leading-tight">Google Play</div>
                </div>
              </a>
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-3 bg-foreground text-background px-5 py-3.5 rounded-xl hover:opacity-90 transition-all font-medium text-sm"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] opacity-70 leading-none">Download on the</div>
                  <div className="text-sm font-semibold leading-tight">App Store</div>
                </div>
              </a>
            </div>
          </div>

          {/* Patient App */}
          <div className="relative group rounded-2xl border-2 border-accent/30 bg-card p-8 sm:p-10 hover:border-accent/60 transition-all duration-300">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-accent rounded-t-2xl" />
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center">
                <Heart className="h-6 w-6 text-accent" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-foreground">Patient App</h3>
                <p className="text-sm text-muted-foreground">For patients and individuals</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-8">
              Access your health records, book appointments, chat with doctors, and manage your care on the go.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={PATIENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-3 bg-foreground text-background px-5 py-3.5 rounded-xl hover:opacity-90 transition-all font-medium text-sm"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M17.523 2.047a.666.666 0 0 0-.32.087L3.67 10.453a.665.665 0 0 0 0 1.094l13.533 8.32a.666.666 0 0 0 1.007-.57V2.703a.667.667 0 0 0-.687-.656zM7.39 12 16.2 4.8v14.4L7.39 12z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] opacity-70 leading-none">GET IT ON</div>
                  <div className="text-sm font-semibold leading-tight">Google Play</div>
                </div>
              </a>
              <a
                href={PATIENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-3 bg-foreground text-background px-5 py-3.5 rounded-xl hover:opacity-90 transition-all font-medium text-sm"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
                </svg>
                <div className="text-left">
                  <div className="text-[10px] opacity-70 leading-none">Download on the</div>
                  <div className="text-sm font-semibold leading-tight">App Store</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadApps;
