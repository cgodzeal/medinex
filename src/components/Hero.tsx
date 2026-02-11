
import { ArrowRight, Users, Building2, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white pt-12 sm:pt-16 pb-16 sm:pb-20 overflow-hidden">
      <div className="container-responsive">
        <div className="text-center">
          <h1 className="text-responsive-3xl font-bold text-gray-900 leading-tight">
            Unified Healthcare
            <span className="text-blue-600"> Records</span>
            <br className="hidden sm:block" />
            <span className="sm:hidden"> </span>
            for Nigeria
          </h1>
          <p className="mt-4 sm:mt-6 text-responsive-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Connect hospitals, clinics, pharmacies, and laboratories on one platform. 
            Enable patients to access their complete medical history, schedule appointments, 
            and communicate with healthcare providers seamlessly.
          </p>
          
          <div className="mt-8 sm:mt-10 flex justify-center">
            <a
              href="https://hospitalrecords.lovable.app/auth"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-base sm:text-lg inline-block text-center"
            >
              Register Now
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
