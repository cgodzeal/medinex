import { Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-responsive py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Link to="/" className="inline-block">
              <img
                src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png"
                alt="Medinex Logo"
                className="h-10 w-auto brightness-200"
              />
            </Link>
            <p className="mt-5 text-primary-foreground/50 max-w-sm leading-relaxed">
              Connecting Nigeria's healthcare ecosystem through unified patient records,
              seamless communication, and innovative technology.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3 text-sm text-primary-foreground/40">
                <MapPin className="h-4 w-4 text-secondary" />
                13 Tunji Bello Street Awoyaya, Off Lekki-Epe Expressway, Lagos State, Nigeria
              </div>
              <div className="flex items-center gap-3 text-sm text-primary-foreground/40">
                <Mail className="h-4 w-4 text-secondary" />
                medinexng@gmail.com
              </div>
              <div className="flex items-center gap-3 text-sm text-primary-foreground/40">
                <Phone className="h-4 w-4 text-secondary" />
                08057979028, 07037592405
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-sm tracking-wide uppercase text-primary-foreground/30 mb-5">Company</h4>
            <ul className="space-y-3">
               {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About' },
                { to: '/team', label: 'Team' },
                { to: '/features', label: 'Features' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-primary-foreground/50 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display font-semibold text-sm tracking-wide uppercase text-primary-foreground/30 mb-5">Legal</h4>
            <ul className="space-y-3">
              {[
                { to: '/privacy', label: 'Privacy Policy' },
                { to: '/terms', label: 'Terms of Service' },
                { to: '/contact', label: 'Help Center' },
              ].map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-sm text-primary-foreground/50 hover:text-secondary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-14 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-primary-foreground/30">
            © 2025 Medinex. All rights reserved.
          </p>
          <p className="text-sm text-primary-foreground/30">
            Made with ❤️ for Nigeria's healthcare future
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;