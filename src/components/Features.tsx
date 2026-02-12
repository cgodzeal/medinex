import { Shield, Users, Calendar, MessageCircle, FileText, Stethoscope, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import messagesImg from '@/assets/messages-screenshot.jpg';
import recordsImg from '@/assets/records-screenshot.jpg';
import patientImg from '@/assets/patient-screenshot.jpg';
import pharmacyImg from '@/assets/pharmacy-screenshot.jpg';
import inventoryImg from '@/assets/inventory-screenshot.jpg';
import financeImg from '@/assets/finance-screenshot.jpg';
import staffImg from '@/assets/staff-screenshot.jpg';

const Features = () => {
  const features = [
    {
      icon: Shield,
      title: "Secure Medical Records",
      description: "Bank-level encryption ensures your medical data is protected and compliant with healthcare regulations.",
    },
    {
      icon: Users,
      title: "Unified Platform",
      description: "Connect hospitals, clinics, pharmacies, and labs on one integrated healthcare ecosystem.",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Book appointments across facilities with real-time availability and automated reminders.",
    },
    {
      icon: MessageCircle,
      title: "Doctor Messaging",
      description: "Secure messaging with providers for consultations, follow-ups, and medical advice.",
    },
    {
      icon: FileText,
      title: "Complete History",
      description: "Access your full medical timeline including prescriptions, lab results, and treatment records.",
    },
    {
      icon: Stethoscope,
      title: "Provider Network",
      description: "Connected network of verified healthcare providers across Nigeria for comprehensive care.",
    }
  ];

  const showcases = [
    {
      title: "Patient Management",
      description: "Complete patient profiles with medical history, vital signs, lab results, prescriptions, and AI-powered summaries — all in one view.",
      image: patientImg,
      alt: "Patient profile showing demographics, vitals, and quick action buttons for visits, lab tests, and prescriptions",
    },
    {
      title: "Secure Messaging",
      description: "HIPAA-compliant messaging between doctors, staff, and across departments. Keep all clinical communication in one secure place.",
      image: messagesImg,
      alt: "Messaging interface showing conversations between healthcare staff members",
    },
    {
      title: "Visit Records & Vitals",
      description: "Digitized visit records with vital signs tracking, doctor notes, and complete treatment timelines for every patient encounter.",
      image: recordsImg,
      alt: "Medical record showing visit details with vital signs including heart rate, temperature, and oxygen saturation",
    },
    {
      title: "Pharmacy & Prescriptions",
      description: "Manage medicine inventory, prescriptions, and dispensing. View and dispense prescriptions created by doctors with a searchable queue.",
      image: pharmacyImg,
      alt: "Pharmacy module showing prescription queue with search and filter options",
    },
    {
      title: "Inventory Management",
      description: "Track stock levels, monitor inventory value, get low-stock alerts, and manage supplies across your facility in real time.",
      image: inventoryImg,
      alt: "Inventory management dashboard showing total items, stock value, and low stock alerts",
    },
    {
      title: "Finance & Accounting",
      description: "Complete billing, payments, expenses, and financial reporting. Track revenue, outstanding payments, and net position at a glance.",
      image: financeImg,
      alt: "Finance dashboard showing total revenue, outstanding bills, expenses, and net position",
    },
    {
      title: "Staff Management",
      description: "Approve or reject staff registration requests, manage roles, and oversee your entire medical team from one centralized view.",
      image: staffImg,
      alt: "Staff management showing approved team members with roles like Nurse, Accountant, and Inventory",
    },
  ];

  return (
    <section id="features" className="py-20 sm:py-32 bg-background">
      <div className="container-responsive">
        {/* Section header */}
        <div className="max-w-3xl mb-16 sm:mb-20">
          <p className="text-secondary font-semibold text-sm tracking-wide uppercase mb-3">Platform Features</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-foreground leading-tight">
            Everything healthcare
            <br className="hidden sm:block" />
            providers need. One platform.
          </h2>
          <p className="mt-5 text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Our comprehensive platform bridges the gap between patients and healthcare providers,
            creating a seamless experience for everyone.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-card border border-border rounded-2xl p-6 sm:p-8 hover:shadow-xl hover:shadow-secondary/5 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-secondary/10 text-secondary mb-5">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-semibold text-foreground mb-3">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Product Showcases */}
        <div className="mt-24 sm:mt-32 space-y-20 sm:space-y-28">
          {showcases.map((item, index) => (
            <div
              key={index}
              className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center`}
            >
              <div className="flex-1 max-w-lg">
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
                  {item.title}
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
              <div className="flex-1 w-full">
                <div className="rounded-2xl overflow-hidden border border-border shadow-xl">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-auto"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 sm:mt-28 relative overflow-hidden rounded-3xl bg-primary p-8 sm:p-16">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(168_60%_40%/0.12),transparent_50%)]" />
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h3 className="font-display text-2xl sm:text-4xl font-bold text-primary-foreground mb-4">
              Ready to transform your facility?
            </h3>
            <p className="text-lg text-primary-foreground/60 mb-8">
              Join leading healthcare facilities already using Medinex to deliver better patient outcomes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://hospitalrecords.lovable.app/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition-all font-semibold text-lg"
              >
                Get Started
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-primary-foreground/20 text-primary-foreground px-8 py-4 rounded-xl hover:bg-primary-foreground/5 transition-all font-semibold text-lg"
              >
                Talk to Sales
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;