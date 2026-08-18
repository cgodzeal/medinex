
import Header from '@/components/Header';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Seo from "@/components/Seo";

const FeaturesPage = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Features - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/features"
      />
      <Header />
      <Features />
      <Footer />
    </div>
  );
};

export default FeaturesPage;
