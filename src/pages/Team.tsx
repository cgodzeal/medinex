import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Seo from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import teamGodszeal from '@/assets/team-godszeal.jpg';
import teamMachill from '@/assets/team-machill.jpg';
import teamKeston from '@/assets/team-keston.jpg';
import teamChioma from '@/assets/team-chioma.jpg';
import teamBryan from '@/assets/team-bryan.jpg';
import teamDelvin from '@/assets/team-delvin.jpg';

const teamOghenero = '/__l5e/assets-v1/556fe17d-0e93-4c21-9f90-a3ddc4d498b9/team-oghenero.jpg';
const teamRejoice = '/__l5e/assets-v1/72cb6637-cbf0-425c-a9c9-97b159c5dc38/team-rejoice.jpg';
const teamCathy = '/__l5e/assets-v1/195c5d01-b4e2-4bae-aa4d-81692a0a4105/team-cathy.jpg';

const team = [
  { name: 'Keston Agboro', role: 'CEO', image: teamKeston, bio: 'Experienced in business management and startup development, with a proven track record of building and scaling successful ventures.' },
  { name: 'Otu Godszeal', role: 'COO', image: teamGodszeal, bio: 'Brings extensive experience in product management and team leadership, driving successful product development and high performing teams.' },
  { name: 'Bryan Ugbosu', role: 'CTO', image: teamBryan, bio: 'Extensive experience in developing and launching products that achieve market impact and business growth.' },
  { name: 'Machill Nwoko', role: 'CMO & Team Lead Customer Support', image: teamMachill, bio: 'Proven expertise in marketing and customer relationship management, delivering measurable business growth and strengthened client loyalty.' },
  { name: 'Chioma Ekwulugo', role: 'Team Lead Product Design and User Experience', image: teamChioma, bio: 'Practical experience in translating ideas into impactful designs that enhance user experience and create measurable business outcomes.' },
  { name: 'Delvin Keston', role: 'Data Protection Management', image: teamDelvin, bio: 'Experience in data management and product development with a strong focus on data security, ensuring safe, reliable, and compliant solutions.' },
  { name: 'Dr Enaikato Cathy Ige-Edaba', role: 'Chief Medical Officer', image: teamCathy, bio: 'Medical doctor guiding clinical standards, care quality and safe adoption of digital health tools across partner facilities.' },
  { name: 'Rejoice Monday-Dickson', role: 'Mobile Application Developer', image: teamRejoice, bio: 'Builds the Medinex mobile experience, delivering fast, reliable access to records and care for patients and clinicians.' },
  { name: 'Oghenero Atakoru', role: 'Business Developer & Marketer', image: teamOghenero, bio: 'Drives facility partnerships and market growth, connecting hospitals, pharmacies and laboratories to the Medinex network.' },
];

const Team = () => (
  <div className="min-h-screen bg-background">
    <Seo
      title="Team - Medinex, Health Infactstructure for Africa."
      description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
      path="/team"
    />
    <Header />

    <main>
      <section className="border-b border-border">
        <div className="container-responsive py-14 sm:py-20">
          <div className="mx-auto max-w-4xl text-center">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              <span className="h-2 w-2 rounded-full bg-secondary" aria-hidden="true" />
              The people behind Medinex
            </p>
            <h1 className="mt-5 font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              A team building a more connected healthcare system.
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Clinicians, operators, designers and engineers working together to build the health data infrastructure Nigerian care depends on.
            </p>
          </div>

          <div className="mx-auto mt-10 flex max-w-4xl flex-col items-center justify-between gap-4 border-y border-border py-4 text-sm sm:flex-row">
            <p className="text-muted-foreground"><span className="font-semibold text-foreground">09</span> team members</p>
            <p className="text-muted-foreground">Based in <span className="font-semibold text-foreground">Lagos, Nigeria</span></p>
            <Button asChild variant="link" className="h-auto px-0">
              <Link to="/contact">Connect with Medinex <ArrowUpRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="container-responsive">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex flex-col gap-3 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-primary">Our team</p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">The people building the record layer.</h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
                Different perspectives, one shared commitment to better connected care.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {team.map((member, index) => (
                <article key={member.name} className="min-w-0">
                  <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-border bg-muted">
                    <img
                      src={member.image}
                      alt={member.name}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute left-3 top-3 rounded-sm border border-border bg-background/90 px-2 py-1 text-xs font-semibold text-primary">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="pt-4">
                    <p className="text-sm font-semibold leading-snug text-secondary">{member.role}</p>
                    <h3 className="mt-1 font-display text-xl font-semibold leading-snug text-foreground">{member.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{member.bio}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Team;