import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Heart, Users, Target, Award, Globe, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              About Medinex
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Revolutionizing Nigeria's healthcare system through unified patient records 
              and seamless medical communication.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16">
            <div className="text-center lg:text-left">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <Target className="h-8 w-8 text-blue-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To empower healthcare providers and patients across Nigeria with secure, accessible, and unified medical records that improve diagnosis, treatment, and continuity of care through innovative digital health solutions.
              </p>
            </div>
            
            <div className="text-center lg:text-left">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto lg:mx-0 mb-6">
                <Globe className="h-8 w-8 text-green-600" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our Vision</h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                To become Nigeria's leading digital health infrastructure—connecting every clinic, hospital, and lab through a seamless patient information system that drives smarter healthcare decisions, nationwide health equity, and life-saving outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 p-2">
                <img 
                  src="/lovable-uploads/f78c4d3f-f40a-4c74-adbd-64f486b76cf4.png" 
                  alt="Medinex Logo" 
                  className="h-8 w-8 object-contain"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Patient-Centered</h3>
              <p className="text-gray-600">
                Every decision we make is focused on improving patient outcomes and healthcare experiences.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Security First</h3>
              <p className="text-gray-600">
                We implement the highest standards of data security and privacy protection.
              </p>
            </div>
            
            <div className="text-center p-6">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Collaboration</h3>
              <p className="text-gray-600">
                We believe in bringing healthcare providers together for better patient care.
              </p>
            </div>
          </div>
        </div>
      </section>


      <Footer />
    </div>
  );
};

export default About;
