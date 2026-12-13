import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Seo from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { Globe2, Heart, ShieldCheck, Target, Users, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const principles = [
  {
    icon: Heart,
    title: 'Care comes first',
    description: 'We build around better care experiences for patients and the people who serve them.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust is essential',
    description: 'We take the responsibility of handling health information seriously, with privacy and security at the centre.',
  },
  {
    icon: Users,
    title: 'Progress is shared',
    description: 'Connected providers can coordinate care and help patients move between services with less friction.',
  },
];

const About = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="About - Medinex, Health Infactstructure for Africa."
      description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
      path="/about"
    />
    <Header />

    <main>
      <section className="border-b border-border bg-background">
        <div className="container-responsive py-14 sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
              About Medinex
            </p>
            <h1 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              The health data infrastructure connecting care across Nigeria.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Medinex brings health records and care providers together, giving facilities a stronger foundation for coordinated care and giving patients a more connected healthcare experience.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link to="/#for-facilities">
                  For healthcare facilities <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to="/#for-investors">
                  For investors and partners <ArrowUpRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>

          <dl className="mx-auto mt-12 grid max-w-4xl grid-cols-1 border-y border-border sm:grid-cols-3">
            <div className="border-b border-border py-5 text-center sm:border-b-0 sm:border-r">
              <dt className="text-sm text-muted-foreground">Headquarters</dt>
              <dd className="mt-1 font-semibold text-foreground">Lagos, Nigeria</dd>
            </div>
            <div className="border-b border-border py-5 text-center sm:border-b-0 sm:border-r">
              <dt className="text-sm text-muted-foreground">Founded</dt>
              <dd className="mt-1 font-semibold text-foreground">2024</dd>
            </div>
            <div className="py-5 text-center">
              <dt className="text-sm text-muted-foreground">Privacy framework</dt>
              <dd className="mt-1 font-semibold text-foreground">NDPA 2023</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="bg-muted/40 py-16 sm:py-20">
        <div className="container-responsive">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold text-primary">One connected foundation</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Built for the people moving healthcare forward.
            </h2>
            <div className="mt-10 grid gap-10 border-t border-border pt-8 md:grid-cols-2 md:gap-12">
              <article>
                <p className="text-sm font-semibold text-secondary">For facilities</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">Better connected care, from one facility to the next.</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Medinex supports hospitals, clinics, pharmacies, laboratories, dental and eye clinics with connected records and pathways to collaborate, refer patients and coordinate services.
                </p>
                <Button asChild className="mt-5 px-0" variant="link">
                  <Link to="/#for-facilities">Explore facility information <ArrowUpRight aria-hidden="true" /></Link>
                </Button>
              </article>

              <article className="border-t border-border pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
                <p className="text-sm font-semibold text-secondary">For investors and partners</p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-foreground">The shared data layer behind a stronger care network.</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  We are building foundational infrastructure for a diverse healthcare ecosystem, where trusted connections between providers can make information more useful across the journey of care.
                </p>
                <Button asChild className="mt-5 px-0" variant="link">
                  <Link to="/#for-investors">Explore the Medinex opportunity <ArrowUpRight aria-hidden="true" /></Link>
                </Button>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="container-responsive">
          <div className="mx-auto grid max-w-4xl gap-10 md:grid-cols-2 md:gap-16">
            <article>
              <div className="flex items-center gap-3 text-primary">
                <Target className="h-5 w-5" aria-hidden="true" />
                <p className="text-sm font-semibold">Our mission</p>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
                Empower providers and patients with unified medical records.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Secure, accessible records that improve diagnosis, treatment and continuity of care for every Nigerian.
              </p>
            </article>
            <article className="border-t border-border pt-8 md:border-l md:border-t-0 md:pl-12 md:pt-0">
              <div className="flex items-center gap-3 text-primary">
                <Globe2 className="h-5 w-5" aria-hidden="true" />
                <p className="text-sm font-semibold">Our vision</p>
              </div>
              <h2 className="mt-4 font-display text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
                Nigeria’s leading digital health infrastructure.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                A connected healthcare system where clinics, hospitals and laboratories can support smarter decisions and better continuity of care.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="container-responsive">
          <div className="mx-auto max-w-4xl">
            <p className="text-sm font-semibold text-primary">What guides us</p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">Principles for connected healthcare.</h2>
            <div className="mt-9 grid border-y border-border sm:grid-cols-3 sm:divide-x sm:divide-border">
              {principles.map(({ icon: Icon, title, description }, index) => (
                <article key={title} className="border-b border-border py-6 sm:border-b-0 sm:px-5 sm:first:pl-0 sm:last:pr-0">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-secondary">0{index + 1}</span>
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary py-12 text-primary-foreground sm:py-16">
        <div className="container-responsive">
          <div className="mx-auto flex max-w-4xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-primary-foreground/75">Build with Medinex</p>
              <h2 className="mt-2 font-display text-3xl font-semibold leading-tight sm:text-4xl">
                Help shape the future of connected healthcare.
              </h2>
            </div>
            <Button asChild size="lg" variant="secondary" className="shrink-0">
              <Link to="/contact">Get in touch <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default About;