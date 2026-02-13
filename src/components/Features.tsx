import { Shield, Users, Calendar, MessageCircle, FileText, Stethoscope, ArrowRight, Pill, Package, DollarSign, UserCog } from 'lucide-react';
import { Link } from 'react-router-dom';
import messagesImg from '@/assets/messages-screenshot.jpg';
import recordsImg from '@/assets/records-screenshot.jpg';
import patientImg from '@/assets/patient-screenshot.jpg';
import pharmacyImg from '@/assets/pharmacy-screenshot.jpg';
import inventoryImg from '@/assets/inventory-screenshot.jpg';
import financeImg from '@/assets/finance-screenshot.jpg';
import staffImg from '@/assets/staff-screenshot.jpg';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';

const Features = () => {
  const coreFeatures = [
    {
      icon: Shield,
      title: "Secure Records",
      description: "Bank-level encryption protects medical data and ensures regulatory compliance.",
    },
    {
      icon: Users,
      title: "Unified Platform",
      description: "Connect hospitals, clinics, pharmacies, and labs on one ecosystem.",
    },
    {
      icon: Calendar,
      title: "Smart Scheduling",
      description: "Real-time availability and automated appointment reminders.",
    },
    {
      icon: MessageCircle,
      title: "Doctor Messaging",
      description: "Secure consultations, follow-ups, and medical advice channels.",
    },
    {
      icon: FileText,
      title: "Complete History",
      description: "Full medical timeline — prescriptions, labs, and treatment records.",
    },
    {
      icon: Stethoscope,
      title: "Provider Network",
      description: "Verified healthcare providers connected across Nigeria.",
    },
  ];

  const modules = [
    {
      icon: UserCog,
      label: "Patient Management",
      title: "Every patient detail,\none unified view.",
      description: "Complete profiles with medical history, vital signs, lab results, prescriptions, and AI-powered summaries — all instantly accessible.",
      image: patientImg,
    },
    {
      icon: MessageCircle,
      label: "Secure Messaging",
      title: "Clinical communication\nthat stays private.",
      description: "HIPAA-compliant messaging between doctors, staff, and departments. All conversations secured and searchable in one place.",
      image: messagesImg,
    },
    {
      icon: FileText,
      label: "Visit Records",
      title: "Digitized visits.\nComplete timelines.",
      description: "Track vital signs, doctor notes, and treatment history for every patient encounter with precision and clarity.",
      image: recordsImg,
    },
    {
      icon: Pill,
      label: "Pharmacy",
      title: "Prescriptions managed,\nstart to finish.",
      description: "Manage medicine inventory, prescriptions, and dispensing. Searchable queue for prescriptions created by doctors.",
      image: pharmacyImg,
    },
    {
      icon: Package,
      label: "Inventory",
      title: "Stock levels tracked\nin real time.",
      description: "Monitor inventory value, get low-stock alerts, and manage supplies across your entire facility effortlessly.",
      image: inventoryImg,
    },
    {
      icon: DollarSign,
      label: "Finance",
      title: "Revenue, expenses,\nand everything between.",
      description: "Complete billing, payments, expenses, and financial reporting. Track outstanding payments and net position at a glance.",
      image: financeImg,
    },
    {
      icon: Users,
      label: "Staff Management",
      title: "Your team, organized\nand empowered.",
      description: "Approve registrations, manage roles, and oversee your medical team from one centralized, intuitive view.",
      image: staffImg,
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-primary pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-secondary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/8 rounded-full blur-[100px]" />
        </div>
        <div className="container-responsive relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
              Platform Features
            </span>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-primary-foreground leading-[1.1] tracking-tight">
              Built for how
              <br />
              healthcare
              <br />
              <span className="text-secondary">actually works.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-primary-foreground/60 max-w-xl leading-relaxed">
              Seven powerful modules. One seamless platform. Designed by people who understand Nigerian healthcare inside out.
            </p>
          </div>

          {/* Dashboard preview */}
          <div className="mt-14 sm:mt-20 rounded-2xl overflow-hidden border border-primary-foreground/10 shadow-2xl shadow-black/40">
            <img src={dashboardImg} alt="Medinex Dashboard" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Core features bento */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container-responsive">
          <div className="max-w-2xl mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight">
              Core capabilities
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              The foundation that powers every module on the platform.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
            {coreFeatures.map((feature, i) => (
              <div
                key={i}
                className="group relative bg-card border border-border rounded-2xl p-7 hover:border-secondary/40 transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                    <feature.icon className="h-5 w-5 text-secondary" />
                  </div>
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Module deep dives */}
      <section className="bg-primary">
        <div className="container-responsive py-20 sm:py-28">
          <div className="max-w-2xl mb-16 sm:mb-20">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Modules</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mt-3 leading-tight">
              Every tool your
              <br className="hidden sm:block" />
              facility needs.
            </h2>
          </div>

          <div className="space-y-24 sm:space-y-32">
            {modules.map((mod, i) => {
              const isReversed = i % 2 === 1;
              return (
                <div
                  key={i}
                  className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center`}
                >
                  {/* Text */}
                  <div className="flex-1 max-w-lg">
                    <div className="inline-flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-lg mb-5">
                      <mod.icon className="h-4 w-4 text-secondary" />
                      <span className="text-secondary text-sm font-medium">{mod.label}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground leading-tight whitespace-pre-line">
                      {mod.title}
                    </h3>
                    <p className="mt-5 text-primary-foreground/60 text-lg leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  {/* Image */}
                  <div className="flex-1 w-full">
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-gradient-to-br from-secondary/20 to-accent/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative rounded-2xl overflow-hidden border border-primary-foreground/10 shadow-xl shadow-black/30">
                        <img
                          src={mod.image}
                          alt={mod.label}
                          className="w-full h-auto"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background py-20 sm:py-28">
        <div className="container-responsive">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary to-secondary/80 p-10 sm:p-16">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/15 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-primary/20 rounded-full blur-[60px]" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-secondary-foreground mb-4">
                Ready to transform your facility?
              </h3>
              <p className="text-lg text-secondary-foreground/70 mb-8">
                Join leading healthcare facilities already using Medinex to deliver better patient outcomes.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://hospitalrecords.lovable.app/auth"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition-all font-semibold text-lg"
                >
                  Get Started
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center border border-secondary-foreground/30 text-secondary-foreground px-8 py-4 rounded-xl hover:bg-secondary-foreground/10 transition-all font-semibold text-lg"
                >
                  Talk to Sales
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;
