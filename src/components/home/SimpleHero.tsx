import { ArrowDown, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';
import { FACILITY_PORTAL_URL, PATIENT_PORTAL_URL, getWhatsAppLink } from '@/lib/contact-links';

const facilityTypes = ['Hospitals', 'Clinics', 'Pharmacies', 'Laboratories', 'Dental', 'Eye care'];

const SimpleHero = () => (
  <section className="bg-background pb-14 pt-14 sm:pb-20 sm:pt-20">
    <div className="container-responsive">
      <div className="mx-auto max-w-4xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/20 px-4 py-2 font-mono text-xs uppercase text-primary">
          <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" />
          Health data infrastructure for Africa
        </p>
        <h1 className="font-display mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
          One connected record. A stronger care network.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          Medinex connects health records, facility operations and referrals, helping care teams work across hospitals, clinics, pharmacies and specialist services.
        </p>

        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={FACILITY_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Register Now <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={FACILITY_PORTAL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-border px-6 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
          >
            Facility sign in <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm">
          <Link to="/book-demo" className="font-medium text-primary underline-offset-4 hover:underline">Book a demo</Link>
          <a href={PATIENT_PORTAL_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline">Patient portal</a>
          <Link to="/staff-portal" className="font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline">Staff portal</Link>
          <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-muted-foreground underline-offset-4 hover:text-primary hover:underline">
            <MessageCircle className="h-4 w-4" aria-hidden="true" /> WhatsApp Medinex
          </a>
        </div>

        <nav aria-label="Explore Medinex" className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <a href="#for-facilities" className="rounded-full bg-secondary/20 px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-secondary/30">For facilities</a>
          <a href="#for-investors" className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">For investors</a>
          <a href="#facility-network" className="rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted hover:text-foreground">Facility network</a>
        </nav>

        <ul className="mt-8 flex flex-wrap justify-center gap-2" aria-label="Facility types">
          {facilityTypes.map((type) => (
            <li key={type} className="rounded-md border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm">{type}</li>
          ))}
        </ul>
      </div>

      <figure className="mx-auto mt-12 max-w-4xl overflow-hidden rounded-lg border border-border bg-card shadow-sm sm:mt-16">
        <figcaption className="flex items-center gap-2 border-b border-border bg-muted px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-primary/30" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/30" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-primary/60" aria-hidden="true" />
          <span className="ml-2 text-xs font-medium text-muted-foreground">Facility dashboard preview</span>
          <span className="sr-only">A preview of the Medinex facility dashboard</span>
        </figcaption>
        <img src={dashboardImg} alt="Medinex facility dashboard showing health records and daily operations" className="block aspect-video h-auto w-full" loading="eager" />
      </figure>

      <a href="#for-facilities" className="mx-auto mt-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
        Explore facility tools <ArrowDown className="h-4 w-4" aria-hidden="true" />
      </a>
    </div>
  </section>
);

export default SimpleHero;