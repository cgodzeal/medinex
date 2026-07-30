import Header from '@/components/Header';
import SimpleHero from '@/components/home/SimpleHero';
import SimpleStack from '@/components/home/SimpleStack';
import SimpleFacilities from '@/components/home/SimpleFacilities';
import SimpleCta from '@/components/home/SimpleCta';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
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
