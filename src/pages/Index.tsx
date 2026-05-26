import Header from '@/components/Header';
import Hero from '@/components/Hero';
import GetStartedPaths from '@/components/GetStartedPaths';
import Features from '@/components/Features';
import MobileAppShowcase from '@/components/MobileAppShowcase';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <GetStartedPaths />
      <Features />
      <MobileAppShowcase />
      <Footer />
    </div>
  );
};

export default Index;
