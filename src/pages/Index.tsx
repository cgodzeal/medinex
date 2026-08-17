import Header from '@/components/Header';
import SimpleHero from '@/components/home/SimpleHero';
import SimpleStack from '@/components/home/SimpleStack';
import SimpleFacilities from '@/components/home/SimpleFacilities';
import SimpleCta from '@/components/home/SimpleCta';
import Footer from '@/components/Footer';
import Seo from "@/components/Seo";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Medinex \u2014 Healthcare Data Infrastructure for Nigeria"
        description="The data infrastructure connecting hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Nigeria, with patient records in one place."
        path="/"
        jsonLd={{"@context": "https://schema.org", "@type": "Organization", "name": "Medinex", "url": "https://medinex.lovable.app", "description": "Healthcare data infrastructure for Nigeria.", "email": "medinexng@gmail.com", "areaServed": "NG"}}
      />
      <Header />
      <main>
        <SimpleHero />
        <SimpleStack />
        <SimpleFacilities />
        <SimpleCta />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
