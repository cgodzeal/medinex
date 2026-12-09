import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { FACILITY_PORTAL_URL, PATIENT_PORTAL_URL, getWhatsAppLink } from '@/lib/contact-links';

const navigation = [
  {
    title: 'Explore',
    links: [
      { to: '/about', label: 'About Medinex' },
      { to: '/features', label: 'Features' },
      { to: '/pricing', label: 'Pricing' },
      { to: '/team', label: 'Team' },
    ],
  },
  {
    title: 'For facilities',
    links: [
      { to: '/#facility-network', label: 'Facility referrals' },
      { to: '/#device-financing', label: 'Device financing' },
      { to: '/book-demo', label: 'Book a demo' },
      { to: '/contact', label: 'Contact Medinex' },
    ],
  },
];

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-secondary/20">
      <div className="container-responsive py-12 sm:py-16">
        <div className="grid gap-10 border-b border-border pb-10 lg:grid-cols-[1.3fr_0.7fr_0.7fr_1.2fr] lg:gap-12">
          <div>
            <Link to="/" className="inline-flex items-center" aria-label="Medinex home">
              <img src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png" alt="Medinex" className="h-14 w-auto" />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              Connected health data infrastructure for hospitals, clinics and care providers across Nigeria.
            </p>
            <a
              href={getWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Message us on WhatsApp <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {navigation.map((column) => (
            <div key={column.title}>
              <h2 className="font-display text-sm font-semibold text-foreground">{column.title}</h2>
              <ul className="mt-4 space-y-3">
                {column.links.map((item) => (
                  <li key={item.to + item.label}>
                    <Link to={item.to} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h2 className="font-display text-sm font-semibold text-foreground">Access and contact</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li><a href={FACILITY_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">Facility sign in</a></li>
              <li><a href={FACILITY_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">Register your facility</a></li>
              <li><a href={PATIENT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">Patient portal</a></li>
              <li className="flex items-start gap-2 pt-1 text-muted-foreground">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <span>Awoyaya, Lekki-Epe Expressway, Lagos</span>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Mail className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="mailto:medinexng@gmail.com" className="break-all hover:text-primary">medinexng@gmail.com</a>
              </li>
              <li className="flex items-center gap-2 text-muted-foreground">
                <Phone className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <a href="tel:+2347037592405" className="hover:text-primary">07037592405</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Medinex. Lagos, Nigeria.</p>
          <div className="flex flex-wrap gap-4">
            <Link to="/privacy" className="hover:text-primary">Privacy policy</Link>
            <Link to="/terms" className="hover:text-primary">Terms of service</Link>
            <span>NDPA 2023 aligned</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;