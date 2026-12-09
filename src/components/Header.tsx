import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-lg">
      <div className="container-responsive">
        <div className="flex h-20 items-center justify-between sm:h-24">
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png"
              alt="Medinex Logo"
              className="h-14 w-auto sm:h-16"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {[
              { to: '/#for-facilities', label: 'Facilities' },
              { to: '/#facility-network', label: 'Referrals' },
              { to: '/#device-financing', label: 'Device financing' },
              { to: '/#for-investors', label: 'Investors' },
              { to: '/features', label: 'Features' },
              { to: '/pricing', label: 'Pricing' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-md px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              to="/staff-portal"
              className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              Staff Portal
            </Link>
            <a
              href="https://hospitalrecords.lovable.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md border border-border px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Sign In
            </a>
            <a
              href="https://hospitalrecords.lovable.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Register Now
            </a>
          </div>

          <button
            className="lg:hidden p-2 -mr-2 text-foreground"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden py-4 space-y-1 border-t border-border animate-fade-in">
             {[
              { to: '/#for-facilities', label: 'Facilities' },
              { to: '/#facility-network', label: 'Referrals' },
              { to: '/#device-financing', label: 'Device financing' },
              { to: '/#for-investors', label: 'Investors' },
              { to: '/features', label: 'Features' },
              { to: '/pricing', label: 'Pricing' },
              { to: '/contact', label: 'Contact' },
              { to: '/staff-portal', label: 'Staff Portal' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block rounded-md px-4 py-3 font-medium text-foreground transition-colors hover:bg-muted"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="px-4 pt-4 grid gap-2">
              <a
                href="https://hospitalrecords.lovable.app/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-md border border-border px-6 py-3 text-center font-semibold text-foreground hover:border-primary hover:text-primary"
                onClick={() => setIsMenuOpen(false)}
              >
                Facility Sign In
              </a>
              <a
                href="https://hospitalrecords.lovable.app/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full rounded-md bg-primary px-6 py-3 text-center font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                onClick={() => setIsMenuOpen(false)}
              >
                Register Now
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;