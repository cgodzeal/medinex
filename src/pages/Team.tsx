import Header from '@/components/Header';
import Footer from '@/components/Footer';
import teamGodszeal from '@/assets/team-godszeal.jpg';
import teamMachill from '@/assets/team-machill.jpg';
import teamKeston from '@/assets/team-keston.jpg';
import teamChioma from '@/assets/team-chioma.jpg';
import teamBryan from '@/assets/team-bryan.jpg';
import teamDelvin from '@/assets/team-delvin.jpg';

const Team = () => {
  const founders = [
    {
      name: "Keston Agboro",
      role: "CEO",
      image: teamKeston,
      bio: "With years of experience in business management and building start ups.",
    },
    {
      name: "Otu Godszeal",
      role: "COO",
      image: teamGodszeal,
      bio: "With years of experience in product management and leading teams.",
    },
    {
      name: "Bryan Ugbosu",
      role: "CTO",
      image: teamBryan,
      bio: "With years of experience building products.",
    },
    {
      name: "Machill Nwoko",
      role: "CMO & Team Lead Customer Support",
      image: teamMachill,
      bio: "Experienced in marketing and customer relationship.",
    },
    {
      name: "Chioma Ekwulugo",
      role: "Team Lead Product Design and User Experience",
      image: teamChioma,
      bio: "With hands on desk experience in turning ideas into designs.",
    },
    {
      name: "Delvin Keston",
      role: "Data Protection Management",
      image: teamDelvin,
      bio: "With years in data management and product development.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
        <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-secondary/8 rounded-full blur-[120px]" />
        <div className="container-responsive relative z-10">
          <div className="text-center">
            <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground mb-6">
              Founding Team
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experienced professionals working together to transform Nigerian healthcare
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 md:py-24">
        <div className="container-responsive">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {founders.map((member) => (
              <div key={member.name} className="group relative">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-secondary/15 to-accent/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative bg-card border border-border rounded-2xl p-8 text-center">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-24 h-24 rounded-full mx-auto mb-6 object-cover ring-2 ring-secondary/20"
                    />
                  ) : (
                    <div className="bg-muted w-24 h-24 rounded-full mx-auto mb-6" />
                  )}
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">{member.name}</h3>
                  <p className="text-secondary font-medium mb-3">{member.role}</p>
                  <p className="text-muted-foreground">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Team;
