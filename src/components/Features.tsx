import { Shield, Users, MessageCircle, FileText, ArrowRight, Package, DollarSign, UserCog, Building2, FlaskConical, Pill, HeartHandshake, Lock, Eye, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import patientImg from '@/assets/patient-screenshot.jpg';
import messagesImg from '@/assets/messages-screenshot.jpg';
import staffImg from '@/assets/staff-screenshot.jpg';
import financeImg from '@/assets/finance-screenshot.jpg';
import inventoryImg from '@/assets/inventory-screenshot.jpg';
import dashboardImg from '@/assets/dashboard-screenshot.jpg';

const Features = () => {
  const hospitalOfferings = [
    {
      icon: FileText,
      title: "Unified Secure Electronic Health Records",
      description: "A central, secure repository that consolidates patient histories from all departments, enabling faster, safer, and more informed care.",
      image: patientImg,
    },
    {
      icon: Building2,
      title: "Hospital Management",
      description: "Manage hospital operations efficiently, from patient flow to department coordination, all on a secure platform.",
      image: dashboardImg,
    },
    {
      icon: UserCog,
      title: "Staff Management",
      description: "Track and manage medical and administrative staff roles, schedules, and performance securely, ensuring smooth hospital operations.",
      image: staffImg,
    },
    {
      icon: DollarSign,
      title: "Financial Management",
      description: "Monitor billing, payments, insurance claims, and revenue streams securely, giving administrators full control over hospital finances.",
      image: financeImg,
    },
    {
      icon: Package,
      title: "Inventory Management",
      description: "Keep track of medical supplies, equipment, and pharmaceuticals in real time, reducing waste and ensuring readiness for patient care.",
      image: inventoryImg,
    },
    {
      icon: MessageCircle,
      title: "Internal Communication",
      description: "Enable secure communication between departments and staff, improving collaboration and coordination across the hospital.",
      image: messagesImg,
    },
  ];

  const ecosystem = [
    {
      icon: Building2,
      label: "Clinics & Hospitals",
      description: "Reliable access to complete patient histories and management tools.",
    },
    {
      icon: FlaskConical,
      label: "Laboratories",
      description: "Share results securely and instantly.",
    },
    {
      icon: Pill,
      label: "Pharmacies",
      description: "Verify prescriptions and medication history safely.",
    },
    {
      icon: HeartHandshake,
      label: "Insurance Partners / HMOs",
      description: "Trusted data for claims and audits.",
    },
  ];

  const adoptionReasons = [
    {
      category: "For Clinics and Hospitals",
      points: [
        "Streamline operations with hospital and staff management tools",
        "Optimize finances and billing with secure financial management",
        "Maintain medical supplies efficiently with real-time inventory control",
        "Improve patient care with unified secure health records",
        "Enhance teamwork with secure internal communication",
      ],
    },
    {
      category: "For Laboratories",
      points: [
        "Share results securely and instantly",
        "Reduce paperwork and delays",
      ],
    },
    {
      category: "For Pharmacies",
      points: [
        "Monitor and manage inventory, track dispensing, and maintain optimal stock levels",
        "Verify prescriptions with up-to-date patient history",
        "Minimize risks from incomplete records",
      ],
    },
    {
      category: "For HMOs & Insurance Partners",
      points: [
        "Access secure, reliable patient data for claims processing",
        "Reduce errors and fraud risk",
      ],
    },
    {
      category: "For Patients",
      points: [
        "Enjoy secure digital access to their complete health history",
        "Secure, instant communication and follow-ups with healthcare providers through teleconsultation",
        "Benefit from coordinated, faster, and safer care",
      ],
    },
  ];

  const securityFeatures = [
    {
      icon: Eye,
      title: "Patient-Controlled Access",
      description: "Patients decide who can view their records, ensuring privacy and confidence.",
    },
    {
      icon: Shield,
      title: "Secure Collaboration",
      description: "Authorized staff can share information safely across departments and facilities.",
    },
    {
      icon: CheckCircle2,
      title: "Regulatory Compliance",
      description: "Medinex aligns with international health data standards, giving hospitals peace of mind.",
    },
    {
      icon: ShieldCheck,
      title: "Data Integrity",
      description: "All medical records, financial, and operational data are protected against loss or tampering.",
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
              Secure Digital Health
              <br />
              Infrastructure for
              <br />
              <span className="text-secondary">Modern Healthcare.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-primary-foreground/60 max-w-xl leading-relaxed">
              Built for the realities of Nigerian healthcare: streamlining workflows, enhancing care delivery, and empowering providers with real-time clinical information.
            </p>
          </div>

          <div className="mt-14 sm:mt-20 rounded-2xl overflow-hidden border border-primary-foreground/10 shadow-2xl shadow-black/40 max-w-4xl mx-auto">
            <img src={dashboardImg} alt="Medinex Dashboard" className="w-full h-auto" />
          </div>
        </div>
      </section>

      {/* Why Medinex Matters */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Why Medinex Matters</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 leading-tight">
              Healthcare data shouldn't be scattered
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Healthcare data is often scattered, paper-based, and hard to access. This leads to delays, repeated tests, and poor coordination between providers. Medinex brings everything into one secure digital system, making patient information easy to access for authorized providers, delivering faster, safer, and better care.
            </p>
          </div>
        </div>
      </section>

      {/* What Medinex Offers for Hospitals */}
      <section className="bg-primary">
        <div className="container-responsive py-20 sm:py-28">
          <div className="max-w-2xl mb-16 sm:mb-20">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">For Hospitals</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mt-3 leading-tight">
              What Medinex Offers
              <br className="hidden sm:block" />
              Your Facility.
            </h2>
          </div>

          <div className="space-y-24 sm:space-y-32">
            {hospitalOfferings.map((mod, i) => {
              const isReversed = i % 2 === 1;
              return (
                <div
                  key={i}
                  className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-10 lg:gap-16 items-center`}
                >
                  <div className="flex-1 max-w-lg">
                    <div className="inline-flex items-center gap-2 bg-secondary/10 px-3 py-1.5 rounded-lg mb-5">
                      <mod.icon className="h-4 w-4 text-secondary" />
                      <span className="text-secondary text-sm font-medium">{mod.title}</span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-primary-foreground leading-tight">
                      {mod.title}
                    </h3>
                    <p className="mt-5 text-primary-foreground/60 text-lg leading-relaxed">
                      {mod.description}
                    </p>
                  </div>

                  <div className="flex-1 w-full max-w-lg">
                    <div className="relative group">
                      <div className="absolute -inset-1 bg-gradient-to-br from-secondary/20 to-accent/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <div className="relative rounded-2xl overflow-hidden border border-primary-foreground/10 shadow-xl shadow-black/30">
                        <img
                          src={mod.image}
                          alt={mod.title}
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

      {/* Healthcare Ecosystem */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container-responsive">
          <div className="max-w-2xl mb-14">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Ecosystem</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 leading-tight">
              Built for Healthcare Providers and Health Systems
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Medinex is more than an app. It's a secure healthcare ecosystem that promotes better clinical decision-making, reduces redundancies, and drives improved health outcomes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {ecosystem.map((item, i) => (
              <div
                key={i}
                className="group relative bg-card border border-border rounded-2xl p-7 hover:border-secondary/40 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-5">
                  <item.icon className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {item.label}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Healthcare Centres Adopt Medinex */}
      <section className="bg-primary py-20 sm:py-28">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Why Adopt Medinex</span>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-primary-foreground mt-3 leading-tight">
              A Complete, Secure Hospital Management Solution
            </h2>
            <p className="mt-4 text-lg text-primary-foreground/60">
              Medinex empowers healthcare centres to run efficiently, manage resources effectively, and focus on patient outcomes, all on a secure, unified platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {adoptionReasons.map((group, i) => (
              <div
                key={i}
                className="bg-primary-foreground/5 border border-primary-foreground/10 rounded-2xl p-7 hover:border-secondary/30 transition-all duration-300"
              >
                <h3 className="font-display text-lg font-semibold text-secondary mb-4">
                  {group.category}
                </h3>
                <ul className="space-y-3">
                  {group.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-3 text-primary-foreground/70 text-sm leading-relaxed">
                      <CheckCircle2 className="h-4 w-4 text-secondary shrink-0 mt-0.5" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security and Trust */}
      <section className="py-20 sm:py-28 bg-background">
        <div className="container-responsive">
          <div className="max-w-3xl mx-auto text-center mb-14">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">Security & Trust</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mt-3 leading-tight">
              Built on Security by Design
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Every piece of patient and hospital data is protected with end-to-end encryption, strict access controls, and globally recognized best practices in health information security.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {securityFeatures.map((feature, i) => (
              <div
                key={i}
                className="group bg-card border border-border rounded-2xl p-7 hover:border-secondary/40 transition-all duration-300 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-5">
                  <feature.icon className="h-7 w-7 text-secondary" />
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 text-center text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
            With Medinex, hospitals and healthcare centres can operate efficiently knowing that patient and operational data is completely secure, building trust with patients, staff, and partners.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-background pb-20 sm:pb-28">
        <div className="container-responsive">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary to-secondary/80 p-10 sm:p-16">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/15 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-primary/20 rounded-full blur-[60px]" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h3 className="font-display text-2xl sm:text-4xl font-bold text-secondary-foreground mb-4">
                Ready to Transform Your Facility?
              </h3>
              <p className="text-lg text-secondary-foreground/70 mb-8">
                Sign up today and join the movement for secure, connected healthcare.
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
