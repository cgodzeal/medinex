import { Mail, Phone, MapPin, ArrowUpRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const navColumns = [
  {
    title: 'Navigate',
    links: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About' },
      { to: '/team', label: 'Team' },
      { to: '/features', label: 'Features' },
    ],
  },
  {
    title: 'Engage',
    links: [
      { to: '/pricing', label: 'Pricing' },
      { to: '/book-demo', label: 'Book a Demo' },
      { to: '/contact', label: 'Contact' },
      { to: '/waitlist', label: 'Waitlist' },
    ],
  },
  {
    title: 'Access',
    links: [
      { to: 'https://hospitalrecords.lovable.app/auth', label: 'Facility Sign In' },
      { to: 'https://hospitalrecords.lovable.app/auth', label: 'Register Facility' },
      { to: 'https://hospitalrecords.lovable.app/patient/auth', label: 'Patient Portal' },
      { to: '/staff-portal', label: 'Staff Portal' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { to: '/privacy', label: 'Privacy Policy' },
      { to: '/terms', label: 'Terms of Service' },
      { to: '/contact', label: 'Help Center' },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Ambient glows */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full bg-secondary/25 blur-[160px]" />
      <div className="pointer-events-none absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-accent/15 blur-[160px]" />

      {/* Kinetic wordmark marquee strip */}
      <div className="relative border-y border-primary-foreground/10 py-5 sm:py-6 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          {Array.from({ length: 2 }).map((_, dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span key={i} className="flex items-center gap-6 sm:gap-8 px-6 sm:px-8">
                  <span className="font-display text-3xl sm:text-5xl font-semibold tracking-tight">
                    Medinex
                  </span>
                  <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-secondary fill-secondary/40 shrink-0" />
                  <span className="font-mono text-[11px] sm:text-xs tracking-[0.3em] uppercase text-primary-foreground/50">
                    One record · Every provider · Everywhere care happens
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-secondary/70 shrink-0" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="relative container-responsive pt-16 sm:pt-24 pb-10">
        {/* Statement row */}
        <div className="grid grid-cols-12 gap-8 border-b border-primary-foreground/10 pb-14">
          <div className="col-span-12 lg:col-span-8">
            <p className="font-mono text-[11px] tracking-[0.25em] uppercase text-secondary/90 mb-6">
              Index / Medinex Nigeria
            </p>
            <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
              One record.
              <br />
              Every provider.
              <br />
              <span className="text-secondary">Everywhere care happens.</span>
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-4 flex lg:justify-end lg:items-end">
            <Link
              to="/book-demo"
              className="group relative inline-flex items-center gap-3 rounded-full bg-secondary text-secondary-foreground px-7 py-4 font-medium shadow-[0_10px_40px_-10px_hsl(var(--secondary)/0.6)] hover:shadow-[0_15px_50px_-10px_hsl(var(--secondary)/0.8)] transition-all"
            >
              <span>Book a demo</span>
              <span className="flex items-center justify-center h-7 w-7 rounded-full bg-secondary-foreground/15 group-hover:rotate-45 transition-transform duration-300">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-12 gap-8 py-14">
          {/* Brand + contact card */}
          <div className="col-span-12 md:col-span-6 lg:col-span-5">
            <div className="rounded-3xl border border-primary-foreground/10 bg-primary-foreground/[0.03] backdrop-blur p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-primary-foreground p-1.5">
                  <img
                    src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png"
                    alt="Medinex"
                    className="h-8 w-auto"
                  />
                </div>
                <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-primary-foreground/40">
                  Healthtech · Lagos
                </span>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-primary-foreground/60">
                Connecting Nigeria's healthcare ecosystem through unified
                patient records, seamless communication, and innovative
                technology.
              </p>

              <ul className="mt-7 space-y-4 text-sm">
                <li className="flex items-start gap-3 group">
                  <span className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/15 text-secondary shrink-0">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span className="text-primary-foreground/70 leading-relaxed pt-1">
                    13 Tunji Bello Street Awoyaya, Off Lekki-Epe Expressway, Lagos State, Nigeria
                  </span>
                </li>
                <li className="flex items-center gap-3 group">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/15 text-secondary shrink-0">
                    <Mail className="h-4 w-4" />
                  </span>
                  <a
                    href="mailto:medinexng@gmail.com"
                    className="text-primary-foreground/70 hover:text-secondary transition"
                  >
                    medinexng@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-3 group">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary/15 text-secondary shrink-0">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span className="text-primary-foreground/70">
                    08057979028 &nbsp;·&nbsp; 07037592405
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Link columns */}
          <div className="col-span-12 md:col-span-6 lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {navColumns.map((col, i) => (
              <div key={col.title}>
                <div className="flex items-center gap-2 mb-6">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary/80">
                    0{i + 1}
                  </span>
                  <span className="h-px flex-1 bg-primary-foreground/15" />
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-primary-foreground/40">
                    {col.title}
                  </span>
                </div>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.to + l.label}>
                      <Link
                        to={l.to}
                        {...(l.to.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="group inline-flex items-center gap-1.5 text-sm text-primary-foreground/75 hover:text-secondary transition"
                      >
                        <span className="relative">
                          {l.label}
                          <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-secondary group-hover:w-full transition-all duration-300" />
                        </span>
                        <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Marker bar */}
        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.25em] uppercase">
            <span className="px-2.5 py-1 rounded-md border border-primary-foreground/15 text-primary-foreground/60">
              © {year} Medinex
            </span>
            <span className="text-primary-foreground/40">Lagos, Nigeria</span>
            <span className="text-primary-foreground/20">/</span>
            <span className="text-secondary">NDPA 2023 Compliant</span>
          </div>
          <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-primary-foreground/40">
            Built for Nigeria's healthcare future
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
