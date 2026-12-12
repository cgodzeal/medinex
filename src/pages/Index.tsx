import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '@/components/Header';
import SimpleHero from '@/components/home/SimpleHero';
import SimpleStack from '@/components/home/SimpleStack';
import SimpleFacilities from '@/components/home/SimpleFacilities';
import OperatorValue from '@/components/home/OperatorValue';
import InvestorThesis from '@/components/home/InvestorThesis';
import FacilityWorkflow from '@/components/home/FacilityWorkflow';
import FacilityNetwork from '@/components/home/FacilityNetwork';
import DeviceFinancing from '@/components/home/DeviceFinancing';
import SimpleCta from '@/components/home/SimpleCta';
import Footer from '@/components/Footer';
import Seo from "@/components/Seo";

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    const targetId = location.hash.slice(1);
    if (!targetId) return;

    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        document.getElementById(decodeURIComponent(targetId))?.scrollIntoView({ block: 'start' });
      });
    });
  }, [location.hash]);

  return (
    <div className="min-h-screen">
      <Seo
        title="Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/"
        jsonLd={{"@context": "https://schema.org", "@type": "Organization", "name": "Medinex", "url": "https://medinex.lovable.app", "description": "The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa.", "email": "medinexng@gmail.com", "areaServed": "Africa"}}
      />
      <Header />
      <main>
        <SimpleHero />
        <FacilityWorkflow />
        <FacilityNetwork />
        <OperatorValue />
        <DeviceFinancing />
        <SimpleStack />
        <SimpleFacilities />
        <InvestorThesis />
        <SimpleCta />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
