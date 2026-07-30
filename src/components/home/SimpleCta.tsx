import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const FACILITY_URL = 'https://hospitalrecords.lovable.app/auth';

const SimpleCta = () => {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-responsive">
        <div className="border-t border-border pt-12 sm:pt-16">
          <h2 className="font-display max-w-3xl text-3xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-5xl">
            Invisible but essential. Like the rails under everything that works.
          </h2>
          <p className="mt-6 max-w-lg text-base text-muted-foreground sm:text-lg">
            Better care. Smarter decisions. Faster innovation. Stronger healthcare systems.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={FACILITY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-7 py-4 text-sm font-semibold text-secondary-foreground transition-transform hover:-translate-y-0.5"
            >
              Register now <ArrowUpRight className="h-4 w-4" />
            </a>
            <Link
              to="/book-demo"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border px-7 py-4 text-sm font-semibold text-foreground transition-colors hover:border-secondary/50 hover:text-secondary"
            >
              Book a demo <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleCta;
