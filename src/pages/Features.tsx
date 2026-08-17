
import Header from '@/components/Header';
import Features from '@/components/Features';
import Footer from '@/components/Footer';
import Seo from "@/components/Seo";

const FeaturesPage = () => {
  return (
    <div className="min-h-screen">
      <Seo
        title="Medinex Features \u2014 Records, Billing, Pharmacy & Labs"
        description="Explore Medinex modules: electronic records, appointments, billing, pharmacy and inventory, laboratory results, telemedicine and analytics."
        path="/features"
      />
      <Header />
      <Features />
      <Footer />
    </div>
  );
};

export default FeaturesPage;
