import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-card/80 backdrop-blur-lg sticky top-0 z-50 border-b border-border">
      <div className="container-responsive">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <Link to="/" className="flex items-center shrink-0">
            <img
              src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png"
              alt="Medinex Logo"
              className="h-12 sm:h-14 w-auto"
            />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {[
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/team', label: 'Team' },
              { to: '/features', label: 'Features' },
              { to: '/pricing', label: 'Pricing' },
              { to: '/contact', label: 'Contact' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-2">
            <Link
              to="/staff-portal"
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted"
            >
              Staff Portal
            </Link>
            <a
              href="https://hospitalrecords.lovable.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 text-sm font-semibold text-foreground hover:text-accent transition-colors rounded-lg border border-border hover:border-accent/50"
            >
              Sign In
            </a>
            <a
              href="https://hospitalrecords.lovable.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-secondary text-secondary-foreground px-5 py-2.5 rounded-lg hover:opacity-90 transition-all font-medium text-sm"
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
              { to: '/', label: 'Home' },
              { to: '/about', label: 'About' },
              { to: '/team', label: 'Team' },
              { to: '/features', label: 'Features' },
              { to: '/pricing', label: 'Pricing' },
              { to: '/contact', label: 'Contact' },
              { to: '/staff-portal', label: 'Staff Portal' },
            ].map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="block px-4 py-3 text-foreground hover:bg-muted rounded-lg transition-colors font-medium"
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
                className="block w-full border border-border text-foreground px-6 py-3 rounded-lg font-semibold text-center hover:border-accent/50"
                onClick={() => setIsMenuOpen(false)}
              >
                Facility Sign In
              </a>
              <a
                href="https://hospitalrecords.lovable.app/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-secondary text-secondary-foreground px-6 py-3 rounded-lg hover:opacity-90 transition-all font-medium text-center"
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