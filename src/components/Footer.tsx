import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-primary text-primary-foreground overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 -right-40 h-[480px] w-[480px] rounded-full bg-secondary/20 blur-[140px]" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-[480px] w-[480px] rounded-full bg-accent/15 blur-[160px]" />

      <div className="relative container-responsive pt-20 sm:pt-28 pb-10">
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
              className="group inline-flex items-center gap-3 rounded-full bg-secondary text-secondary-foreground px-6 py-3.5 font-medium hover:opacity-90 transition"
            >
              Book a demo
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </Link>
          </div>
        </div>

        {/* Columns */}
        <div className="grid grid-cols-12 gap-8 py-14">
          <div className="col-span-12 md:col-span-5">
            <Link to="/" className="inline-block">
              <img
                src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png"
                alt="Medinex Logo"
                className="h-10 w-auto brightness-[2]"
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-primary-foreground/55">
              Connecting Nigeria's healthcare ecosystem through unified patient
              records, seamless communication, and innovative technology.
            </p>

            <ul className="mt-7 space-y-3 text-sm">
              <li className="flex items-start gap-3 text-primary-foreground/60">
                <MapPin className="h-4 w-4 mt-0.5 text-secondary shrink-0" />
                13 Tunji Bello Street Awoyaya, Off Lekki-Epe Expressway, Lagos State, Nigeria
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/60">
                <Mail className="h-4 w-4 text-secondary shrink-0" />
                <a href="mailto:medinexng@gmail.com" className="hover:text-secondary transition">medinexng@gmail.com</a>
              </li>
              <li className="flex items-center gap-3 text-primary-foreground/60">
                <Phone className="h-4 w-4 text-secondary shrink-0" />
                08057979028 &nbsp;·&nbsp; 07037592405
              </li>
            </ul>
          </div>

          {[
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
              title: 'Legal',
              links: [
                { to: '/privacy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms of Service' },
                { to: '/contact', label: 'Help Center' },
              ],
            },
          ].map((col, i) => (
            <div key={col.title} className="col-span-6 md:col-span-2 lg:col-span-2">
              <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-primary-foreground/35 mb-5">
                0{i + 1} / {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1.5 text-sm text-primary-foreground/70 hover:text-secondary transition"
                    >
                      {l.label}
                      <ArrowUpRight className="h-3 w-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Marker bar */}
        <div className="border-t border-primary-foreground/10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary-foreground/40">
            © {year} Medinex · Lagos, Nigeria · NDPA 2023 compliant
          </p>
          <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-primary-foreground/40">
            Built for Nigeria's healthcare future
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
