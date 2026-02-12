import { ArrowRight } from 'lucide-react';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';

const Hero = () => {
  const stats = [
    { value: '200+', label: 'Healthcare Facilities' },
    { value: '50K+', label: 'Patient Records' },
    { value: '99.9%', label: 'Uptime SLA' },
    { value: '36', label: 'Nigerian States' },
  ];

  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(168_60%_40%/0.15),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(38_92%_55%/0.08),transparent_50%)]" />

      <div className="relative container-responsive pt-20 sm:pt-28 pb-20 sm:pb-32">
        <div className="max-w-4xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 text-secondary-foreground rounded-full px-4 py-1.5 text-sm font-medium mb-8 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            <span className="text-primary-foreground/80">Now onboarding healthcare facilities</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight">
            The future of
            <br />
            healthcare records
            <br />
            <span className="text-secondary">in Nigeria.</span>
          </h1>

          <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-primary-foreground/60 max-w-2xl leading-relaxed">
            One platform connecting hospitals, clinics, pharmacies, and laboratories.
            Giving patients complete ownership of their medical history.
          </p>

          <div className="mt-10 sm:mt-12 flex flex-col sm:flex-row gap-4">
            <a
              href="https://hospitalrecords.lovable.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition-all font-semibold text-lg shadow-lg shadow-secondary/20"
            >
              Register Now
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 border border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-xl hover:bg-primary-foreground/5 transition-all font-semibold text-lg"
            >
              See How It Works
            </a>
          </div>
        </div>

        {/* Product Screenshot */}
        <div className="mt-16 sm:mt-20 rounded-2xl overflow-hidden border border-primary-foreground/10 shadow-2xl shadow-black/30">
          <img
            src={dashboardImg}
            alt="Medinex hospital dashboard showing patient records, staff management, and hospital information"
            className="w-full h-auto"
            loading="eager"
          />
        </div>

        {/* Stats bar */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-primary-foreground/10 pt-10">
          {stats.map((stat, i) => (
            <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="font-display text-3xl sm:text-4xl font-bold text-secondary">{stat.value}</div>
              <div className="mt-1 text-sm text-primary-foreground/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;