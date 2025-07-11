
import { ArrowRight, Users, Building2, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative bg-gradient-to-br from-blue-50 to-white pt-16 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
            Unified Healthcare
            <span className="text-blue-600"> Records</span>
            <br />
            for Nigeria
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Connect hospitals, clinics, pharmacies, and laboratories on one platform. 
            Enable patients to access their complete medical history, schedule appointments, 
            and communicate with healthcare providers seamlessly.
          </p>
          
          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/waitlist"
              className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors font-semibold text-lg inline-flex items-center justify-center group"
            >
              Join Our Waitlist
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/features"
              className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors font-semibold text-lg"
            >
              Learn More
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">1000+</div>
              <div className="text-gray-600">Healthcare Providers</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <Building2 className="h-8 w-8 text-green-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">50+</div>
              <div className="text-gray-600">Partner Facilities</div>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm border">
              <MessageSquare className="h-8 w-8 text-purple-600 mx-auto mb-3" />
              <div className="text-2xl font-bold text-gray-900">24/7</div>
              <div className="text-gray-600">Patient Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
