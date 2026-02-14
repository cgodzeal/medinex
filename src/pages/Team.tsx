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
      name: "Cloud",
      role: "Data Protection Management",
      image: teamDelvin,
      bio: "With years in data management and product development.",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Founding Team
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Experienced professionals working together to transform Nigerian healthcare
            </p>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {founders.map((member) => (
              <div key={member.name} className="bg-white rounded-2xl shadow-lg p-8 text-center">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                  />
                ) : (
                  <div className="bg-gray-200 w-24 h-24 rounded-full mx-auto mb-6" />
                )}
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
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
