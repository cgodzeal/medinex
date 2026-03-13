import { Building2, Heart, ExternalLink, Smartphone } from 'lucide-react';

const FACILITY_URL = "https://hospitalrecords.lovable.app/auth";
const PATIENT_URL = "https://hospitalrecords.lovable.app/patient/auth";

const DownloadApps = () => {
  return (
    <section className="py-20 sm:py-28 bg-background">
      <div className="container-responsive">
        <div className="text-center mb-14">
          <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Install</span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 leading-tight">
            Install Medinex on Your Device
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Open the app in your browser, then tap <strong>"Add to Home Screen"</strong> to install it like a native app. No app store needed.
          </p>
          <p className="mt-3 text-secondary font-semibold text-sm tracking-wide">No fees for onboarding</p>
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
                <h3 className="font-display text-xl font-bold text-foreground">Medinex Facility</h3>
                <p className="text-sm text-muted-foreground">For hospitals, clinics, and staff</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Manage patients, records, staff, billing, and hospital operations from your mobile device.
            </p>
            <div className="bg-secondary/5 rounded-lg p-3 mb-6 text-xs text-muted-foreground">
              <Smartphone className="inline h-3.5 w-3.5 mr-1.5 -mt-0.5" />
              <strong>How to install:</strong> Open the link below, then use your browser menu to select "Add to Home Screen" or "Install App".
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={FACILITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-3 bg-secondary text-secondary-foreground px-5 py-3.5 rounded-xl hover:bg-secondary/90 transition-all font-medium text-sm w-full"
              >
                <ExternalLink className="h-5 w-5" />
                <span>Open Facility App</span>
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
                <h3 className="font-display text-xl font-bold text-foreground">Medinex Patient</h3>
                <p className="text-sm text-muted-foreground">For patients and individuals</p>
              </div>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Access your health records, book appointments, chat with doctors, and manage your care on the go.
            </p>
            <div className="bg-accent/5 rounded-lg p-3 mb-6 text-xs text-muted-foreground">
              <Smartphone className="inline h-3.5 w-3.5 mr-1.5 -mt-0.5" />
              <strong>How to install:</strong> Open the link below, then use your browser menu to select "Add to Home Screen" or "Install App".
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={PATIENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center justify-center gap-3 bg-accent text-accent-foreground px-5 py-3.5 rounded-xl hover:bg-accent/90 transition-all font-medium text-sm w-full"
              >
                <ExternalLink className="h-5 w-5" />
                <span>Open Patient App</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DownloadApps;
