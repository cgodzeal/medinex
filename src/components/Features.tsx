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
      <section className="relative overflow-hidden bg-primary pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-secondary/15 rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                'linear-gradient(to right, hsl(var(--primary-foreground)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--primary-foreground)) 1px, transparent 1px)',
              backgroundSize: '64px 64px',
            }}
          />
        </div>
        <div className="container-responsive relative z-10">
          <div className="grid grid-cols-12 gap-6 items-end">
            <div className="col-span-12 lg:col-span-9">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-6">
                09 &nbsp;/&nbsp; Platform Features
              </p>
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-primary-foreground leading-[1.02] tracking-tight">
                Secure digital health<br />
                infrastructure for<br />
                <span className="text-secondary">modern healthcare.</span>
              </h1>
              <p className="mt-6 text-lg sm:text-xl text-primary-foreground/60 max-w-xl leading-relaxed">
                Built for the realities of Nigerian healthcare: streamlining workflows, enhancing care delivery and empowering providers with real time clinical information.
              </p>
            </div>
            <div className="col-span-12 lg:col-span-3">
              <ul className="lg:border-l lg:border-primary-foreground/15 lg:pl-6 space-y-3">
                {[
                  { l: 'Compliance', v: 'NDPA 2023' },
                  { l: 'Encryption', v: 'End to end' },
                  { l: 'Uptime', v: 'Mission grade' },
                ].map((m) => (
                  <li key={m.l}>
                    <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-primary-foreground/40">{m.l}</p>
                    <p className="text-sm font-medium text-primary-foreground mt-0.5">{m.v}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-14 sm:mt-20 rounded-3xl overflow-hidden border border-primary-foreground/10 shadow-2xl shadow-black/40 max-w-5xl mx-auto">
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
              Healthcare infrastructure for everyone
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Medinex is building the digital infrastructure that connects healthcare providers and patients through one secure platform. By unifying medical records, payments, and healthcare services, we enable faster clinical decisions, improve care coordination, reduce inefficiencies, and make healthcare more accessible, connected, and reliable across Nigeria and Africa.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://hospitalrecords.lovable.app/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center bg-primary text-primary-foreground px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity"
              >
                Register your facility
              </a>
              <a
                href="https://patientrecords.lovable.app/auth"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-border text-foreground px-6 py-3 rounded-full font-semibold hover:bg-muted transition-colors"
              >
                Access patient records
              </a>
            </div>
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

    </div>
  );
};

export default Features;
