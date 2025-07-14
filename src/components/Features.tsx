import { Shield, Users, Calendar, MessageCircle, FileText, Stethoscope } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Medical Records", 
      description: "Bank-level encryption ensures your medical data is protected and compliant with healthcare regulations.",
      color: "blue",
      image: "/lovable-uploads/ac3e8967-c78f-4df0-b88f-1f4f5228cabb.png"
    },
    {
      icon: Users,
      title: "Unified Platform",
      description: "Connect hospitals, clinics, pharmacies, and labs on one integrated healthcare ecosystem.",
      color: "green", 
      image: "/lovable-uploads/76711699-ce88-4aba-af46-34cc5c10e0b1.png"
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Book appointments across different facilities with real-time availability and automated reminders.",
      color: "purple",
      image: "/lovable-uploads/028300f8-d689-4fca-9de6-9f426a35ced1.png"
    },
    {
      icon: MessageCircle,
      title: "Doctor Messaging",
      description: "Secure messaging with healthcare providers for consultations, follow-ups, and medical advice.",
      color: "orange",
      image: "/lovable-uploads/dbf28e13-22ab-4f32-97b0-e473fbd6fe49.png"
    },
    {
      icon: FileText,
      title: "Complete History",
      description: "Access your complete medical timeline including prescriptions, lab results, and treatment records.",
      color: "pink",
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80"
    },
    {
      icon: Stethoscope,
      title: "Provider Network",
      description: "Connected network of verified healthcare providers across Nigeria for comprehensive care.",
      color: "indigo",
      image: "/lovable-uploads/748791f0-80cf-4892-b66c-aa6a011d6826.png"
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600",
      green: "bg-green-100 text-green-600", 
      purple: "bg-purple-100 text-purple-600",
      orange: "bg-orange-100 text-orange-600",
      pink: "bg-pink-100 text-pink-600",
      indigo: "bg-indigo-100 text-indigo-600"
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  return (
    <section className="py-responsive bg-white">
      <div className="container-responsive">
        {/* Hero Section with African Healthcare Background */}
        <div className="relative text-center mb-12 sm:mb-16 py-12 sm:py-16 rounded-2xl sm:rounded-3xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-blue-700/90"></div>
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
              alt="African healthcare professionals"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="relative z-10 text-white px-4 sm:px-6">
            <h2 className="text-responsive-2xl md:text-5xl font-bold mb-4">
              Revolutionizing Healthcare in Nigeria
            </h2>
            <p className="text-responsive-base md:text-2xl text-blue-100 max-w-4xl mx-auto">
              Our comprehensive platform bridges the gap between patients and healthcare providers, 
              creating a seamless experience for everyone in the healthcare ecosystem.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-responsive">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group">
              {/* Feature Image with Loading States */}
              <div className="relative h-40 sm:h-48 overflow-hidden bg-gray-200">
                <img 
                  src={feature.image} 
                  alt={`${feature.title} - African healthcare context`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  loading="lazy"
                  onLoad={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.parentElement?.classList.remove('bg-gray-200');
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    if (target.parentElement) {
                      target.parentElement.innerHTML = `
                        <div class="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                          <div class="text-gray-400 text-center">
                            <div class="text-4xl mb-2">🏥</div>
                            <div class="text-sm">${feature.title}</div>
                          </div>
                        </div>
                      `;
                    }
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                <div className={`absolute top-4 left-4 inline-flex p-3 rounded-xl ${getColorClasses(feature.color)} shadow-lg backdrop-blur-sm`}>
                  <feature.icon className="h-6 w-6" />
                </div>
              </div>
              
              {/* Feature Content */}
              <div className="p-4 sm:p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section with African Healthcare Context */}
        <div className="mt-16 sm:mt-20 bg-gradient-to-r from-gray-50 to-blue-50 rounded-2xl sm:rounded-3xl p-6 sm:p-12">
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-responsive-xl font-bold text-gray-900 mb-2">
              Transforming Healthcare Across Nigeria
            </h3>
            <p className="text-sm sm:text-base text-gray-600">
              Making quality healthcare accessible to every Nigerian
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 text-center">
            <div className="group hover:scale-105 transition-transform duration-200">
              <div className="text-2xl sm:text-4xl font-bold text-blue-600 mb-1 sm:mb-2">500+</div>
              <div className="text-sm sm:text-base text-gray-600">Healthcare Facilities</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">Across 36 States</div>
            </div>
            <div className="group hover:scale-105 transition-transform duration-200">
              <div className="text-2xl sm:text-4xl font-bold text-green-600 mb-1 sm:mb-2">50K+</div>
              <div className="text-sm sm:text-base text-gray-600">Patients Served</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">From Lagos to Kano</div>
            </div>
            <div className="group hover:scale-105 transition-transform duration-200">
              <div className="text-2xl sm:text-4xl font-bold text-purple-600 mb-1 sm:mb-2">24/7</div>
              <div className="text-sm sm:text-base text-gray-600">Support Available</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">English & Local Languages</div>
            </div>
            <div className="group hover:scale-105 transition-transform duration-200">
              <div className="text-2xl sm:text-4xl font-bold text-orange-600 mb-1 sm:mb-2">99.9%</div>
              <div className="text-sm sm:text-base text-gray-600">Uptime Guarantee</div>
              <div className="text-xs sm:text-sm text-gray-500 mt-1">Reliable Healthcare Access</div>
            </div>
          </div>
        </div>

        {/* Enhanced CTA Section with African Healthcare Professionals */}
        <div className="mt-12 sm:mt-16 relative overflow-hidden rounded-2xl sm:rounded-3xl">
          <div className="absolute inset-0">
            <img 
              src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
              alt="African healthcare professionals working together"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/95 to-blue-700/95"></div>
          </div>
          <div className="relative z-10 text-center p-6 sm:p-12 text-white">
            <h3 className="text-responsive-xl md:text-4xl font-bold mb-4">
              Ready to Transform Healthcare in Nigeria?
            </h3>
            <p className="text-base sm:text-xl mb-6 sm:mb-8 text-blue-100 max-w-2xl mx-auto">
              Join the waitlist and be among the first healthcare facilities to experience Medinex's revolutionary platform built for Nigerian healthcare needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md sm:max-w-none mx-auto">
              <button className="bg-white text-blue-600 px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-gray-100 transition-colors font-semibold text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                Join Waitlist Now
              </button>
              <button className="border-2 border-white text-white px-6 sm:px-8 py-3 sm:py-4 rounded-xl hover:bg-white hover:text-blue-600 transition-colors font-semibold text-base sm:text-lg hover:shadow-xl transform hover:-translate-y-1">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
