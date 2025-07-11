
import { Shield, Users, Calendar, MessageCircle, FileText, Stethoscope } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Medical Records",
      description: "Bank-level encryption ensures your medical data is protected and compliant with healthcare regulations.",
      color: "blue"
    },
    {
      icon: Users,
      title: "Unified Platform",
      description: "Connect hospitals, clinics, pharmacies, and labs on one integrated healthcare ecosystem.",
      color: "green"
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Book appointments across different facilities with real-time availability and automated reminders.",
      color: "purple"
    },
    {
      icon: MessageCircle,
      title: "Doctor Messaging",
      description: "Secure messaging with healthcare providers for consultations, follow-ups, and medical advice.",
      color: "orange"
    },
    {
      icon: FileText,
      title: "Complete History",
      description: "Access your complete medical timeline including prescriptions, lab results, and treatment records.",
      color: "pink"
    },
    {
      icon: Stethoscope,
      title: "Provider Network",
      description: "Connected network of verified healthcare providers across Nigeria for comprehensive care.",
      color: "indigo"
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
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Revolutionizing Healthcare in Nigeria
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform bridges the gap between patients and healthcare providers, 
            creating a seamless experience for everyone in the healthcare ecosystem.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl p-8 shadow-lg border hover:shadow-xl transition-shadow">
              <div className={`inline-flex p-3 rounded-lg ${getColorClasses(feature.color)} mb-6`}>
                <feature.icon className="h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Healthcare?
          </h3>
          <p className="text-xl mb-8 text-blue-100">
            Join the waitlist and be among the first healthcare facilities to experience Medinex.
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors font-semibold text-lg">
            Join Waitlist Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;
