import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero, SectionHeading } from '@/components/ui/page-shell';
import { Heart, Users, Target, Globe, Shield, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from "@/components/Seo";

const About = () => {
  const values = [
    { icon: Heart, title: 'Patient Centered', desc: 'Every decision improves outcomes and the lived experience of care.' },
    { icon: Shield, title: 'Security First', desc: 'NDPA 2023 compliance and bank-grade encryption are non negotiable.' },
    { icon: Users, title: 'Collaboration', desc: 'We connect providers so care is coordinated, not fragmented.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="About - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/about"
      />
      <Header />

      <PageHero
        index="01"
        eyebrow="About Medinex"
        title={
          <>
            Reimagining healthcare<br />
            <span className="text-secondary">for Nigeria.</span>
          </>
        }
        description="A unified digital health infrastructure for clinics, hospitals, laboratories and pharmacies across the country."
        meta={[
          { label: 'Headquarters', value: 'Lagos, Nigeria' },
          { label: 'Founded', value: '2024' },
          { label: 'Compliance', value: 'NDPA 2023' },
        ]}
      />

      {/* Mission / Vision — split editorial */}
      <section className="py-20 sm:py-28">
        <div className="container-responsive">
          <div className="grid grid-cols-12 gap-6">
            <div className="col-span-12 lg:col-span-6">
              <div className="h-full rounded-3xl border border-border bg-card p-10 sm:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 h-40 w-40 bg-secondary/8 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary">02 / Mission</span>
                    <Target className="h-5 w-5 text-secondary" />
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-6">
                    Empower providers and patients with unified medical records.
                  </h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Secure, accessible records that improve diagnosis, treatment, and continuity of care for every Nigerian.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-6 lg:mt-16">
              <div className="h-full rounded-3xl bg-primary text-primary-foreground p-10 sm:p-12 relative overflow-hidden">
                <div className="absolute -bottom-20 -right-10 h-60 w-60 bg-secondary/20 rounded-full blur-3xl" />
                <div className="relative">
                  <div className="flex items-center justify-between mb-8">
                    <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary">03 / Vision</span>
                    <Globe className="h-5 w-5 text-secondary" />
                  </div>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold leading-tight mb-6">
                    Nigeria's leading digital health infrastructure.
                  </h2>
                  <p className="text-primary-foreground/65 leading-relaxed">
                    Every clinic, hospital and lab connected through one seamless patient information system that drives smarter, life saving decisions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28 bg-muted/40 border-y border-border">
        <div className="container-responsive">
          <SectionHeading
            index="04"
            eyebrow="What drives us"
            title={<>Three principles. <span className="text-secondary">Zero compromise.</span></>}
            description="The standards we hold ourselves to as we build the connective tissue of Nigerian healthcare."
          />

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-px bg-border rounded-3xl overflow-hidden">
            {values.map((v, i) => (
              <div key={v.title} className="bg-background p-10 group hover:bg-card transition-colors">
                <div className="flex items-start justify-between mb-8">
                  <span className="font-mono text-xs tracking-widest text-secondary">0{i + 1}</span>
                  <v.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-display text-xl font-semibold text-foreground mb-3">{v.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="container-responsive">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary via-secondary to-accent p-12 sm:p-16">
            <div className="absolute top-0 right-0 h-72 w-72 bg-white/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 h-52 w-52 bg-primary/30 rounded-full blur-3xl" />
            <div className="relative grid grid-cols-12 gap-6 items-end">
              <div className="col-span-12 lg:col-span-8">
                <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary-foreground/70 mb-4">
                  05 / Join us
                </p>
                <h3 className="font-display text-3xl sm:text-5xl font-semibold text-secondary-foreground leading-[1.05]">
                  Help build the standard for connected healthcare in Nigeria.
                </h3>
              </div>
              <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
                <Link
                  to="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-primary text-primary-foreground px-7 py-4 font-semibold hover:opacity-90 transition"
                >
                  Get in touch
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
