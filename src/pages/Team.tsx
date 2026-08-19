import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';
import teamGodszeal from '@/assets/team-godszeal.jpg';
import teamMachill from '@/assets/team-machill.jpg';
import teamKeston from '@/assets/team-keston.jpg';
import teamChioma from '@/assets/team-chioma.jpg';
import teamBryan from '@/assets/team-bryan.jpg';
import teamDelvin from '@/assets/team-delvin.jpg';
import Seo from "@/components/Seo";

const teamOghenero = '/__l5e/assets-v1/556fe17d-0e93-4c21-9f90-a3ddc4d498b9/team-oghenero.jpg';
const teamRejoice = '/__l5e/assets-v1/72cb6637-cbf0-425c-a9c9-97b159c5dc38/team-rejoice.jpg';
const teamCathy = '/__l5e/assets-v1/195c5d01-b4e2-4bae-aa4d-81692a0a4105/team-cathy.jpg';

const Team = () => {
  const founders = [
    { name: 'Keston Agboro', role: 'CEO', image: teamKeston, bio: 'Experienced in business management and startup development, with a proven track record of building and scaling successful ventures.' },
    { name: 'Otu Godszeal', role: 'COO', image: teamGodszeal, bio: 'Brings extensive experience in product management and team leadership, driving successful product development and high performing teams.' },
    { name: 'Bryan Ugbosu', role: 'CTO', image: teamBryan, bio: 'Extensive experience in developing and launching products that achieve market impact and business growth.' },
    { name: 'Dr Enaikato Cathy Ige-Edaba', role: 'Chief Medical Officer', image: teamCathy, bio: 'Medical doctor guiding clinical standards, care quality and safe adoption of digital health tools across partner facilities.' },
    { name: 'Machill Nwoko', role: 'CMO & Team Lead Customer Support', image: teamMachill, bio: 'Proven expertise in marketing and customer relationship management, delivering measurable business growth and strengthened client loyalty.' },
    { name: 'Chioma Ekwulugo', role: 'Team Lead Product Design and User Experience', image: teamChioma, bio: 'Practical experience in translating ideas into impactful designs that enhance user experience and create measurable business outcomes.' },
    { name: 'Rejoice Monday-Dickson', role: 'Mobile Application Developer', image: teamRejoice, bio: 'Builds the Medinex mobile experience, delivering fast, reliable access to records and care for patients and clinicians.' },
    { name: 'Oghenero Atakoru', role: 'Business Developer & Marketer', image: teamOghenero, bio: 'Drives facility partnerships and market growth, connecting hospitals, pharmacies and laboratories to the Medinex network.' },
    { name: 'Delvin Keston', role: 'Data Protection Management', image: teamDelvin, bio: 'Experience in data management and product development with a strong focus on data security, ensuring safe, reliable, and compliant solutions.' },
  ];


  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Team - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/team"
      />
      <Header />

      <PageHero
        index="02"
        eyebrow="Founding Team"
        title={<>The people building <span className="text-secondary">Medinex.</span></>}
        description="Operators, engineers, designers and clinicians shaping the future of Nigerian healthcare from Lagos."
        meta={[
          { label: 'Members', value: '09 founding' },
          { label: 'Based in', value: 'Lagos, NG' },
        ]}
      />

      {/* Team grid — editorial split card */}
      <section className="py-20 sm:py-28">
        <div className="container-responsive">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground mb-10">
            Founding team
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {founders.map((m, i) => (
              <article
                key={m.name}
                className="group relative rounded-3xl border border-border bg-card overflow-hidden hover:border-secondary/40 transition-all duration-500"
              >
                <div className="grid grid-cols-12 items-center">
                  <div className="col-span-5 sm:col-span-4 relative aspect-square overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 font-mono text-[10px] tracking-[0.25em] uppercase text-white/90 bg-black/30 backdrop-blur px-2 py-1 rounded">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="col-span-7 sm:col-span-8 p-6 sm:p-8">
                    <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary mb-2">
                      {m.role}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-foreground mb-3">
                      {m.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{m.bio}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Team;
