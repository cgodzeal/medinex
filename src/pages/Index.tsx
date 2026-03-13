
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import MobileAppShowcase from '@/components/MobileAppShowcase';
import DownloadApps from '@/components/DownloadApps';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <MobileAppShowcase />
      <DownloadApps />
      <Footer />
    </div>
  );
};

export default Index;
