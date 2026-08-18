import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';
import Seo from "@/components/Seo";

const sections = [
  { n: '01', title: 'Acceptance of Terms', body: 'By accessing or using Medinex Nigeria\'s platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, do not use our services.' },
  { n: '02', title: 'Services Provided', body: 'Medinex offers electronic health record storage, appointment scheduling, medical notifications, and secure communication between patients and healthcare providers.' },
  { n: '03', title: 'User Eligibility', body: 'Users must be at least 18 years old or have parental or guardian consent if underage. Healthcare providers must be licensed and verified before accessing patient data.' },
  { n: '04', title: 'Account Registration', body: 'To access services, you must register with accurate information. You are responsible for maintaining the confidentiality of your account credentials.' },
  { n: '05', title: 'Patient Responsibilities', body: 'Patients must provide truthful health information and follow medical advice given by licensed professionals using the platform.' },
  { n: '06', title: 'Healthcare Provider Responsibilities', body: 'Providers must comply with Nigerian medical laws, keep records confidential, and use Medinex only for legitimate healthcare purposes.' },
  { n: '07', title: 'Data Privacy', body: 'All user data is protected under the Nigeria Data Protection Act 2023. By using Medinex, you consent to the collection and use of your data as outlined in our Privacy Policy.' },
  { n: '08', title: 'Intellectual Property', body: 'Medinex and its content (software, logo, text) are protected by intellectual property laws. You may not copy, modify, or distribute our materials without permission.' },
  { n: '09', title: 'Prohibited Activities', body: 'You may not misuse the platform, attempt unauthorized access, or use the service for unlawful purposes.' },
  { n: '10', title: 'Termination', body: 'We may suspend or terminate access to Medinex for violations of these terms or any unauthorized use. You may also stop using the service at any time.' },
  { n: '11', title: 'Disclaimers', body: 'Medinex is not a substitute for professional medical judgment. We are not responsible for clinical decisions made using our platform.' },
  { n: '12', title: 'Limitation of Liability', body: 'Medinex is not liable for indirect or incidental damages. Our total liability will not exceed the amount paid to us for services, if any.' },
  { n: '13', title: 'Changes to Terms', body: 'We may update these terms at any time. Continued use of the service constitutes acceptance of the revised terms.' },
  { n: '14', title: 'Governing Law', body: 'These terms are governed by the laws of the Federal Republic of Nigeria.' },
  { n: '15', title: 'Contact', body: 'For questions or support, contact Medinex Nigeria at 13 Prof Tunji Bello Street, Awoyaya, Ibeju-Lekki, Lagos or support@medinex.ng.' },
];

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Terms of Service - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/terms"
      />
      <Header />

      <PageHero
        index="07"
        eyebrow="Terms of Service"
        title={<>The rules that <span className="text-secondary">govern Medinex.</span></>}
        description="Please read these terms carefully before using Medinex Nigeria's platform."
        meta={[
          { label: 'Last updated', value: new Date().toLocaleDateString() },
          { label: 'Jurisdiction', value: 'Nigeria' },
        ]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-responsive max-w-5xl">
          <div className="space-y-px bg-border rounded-3xl overflow-hidden">
            {sections.map((s) => (
              <article key={s.n} className="bg-background p-8 sm:p-10">
                <div className="grid grid-cols-12 gap-6">
                  <div className="col-span-12 sm:col-span-3">
                    <span className="font-mono text-xs tracking-[0.3em] uppercase text-secondary">{s.n}</span>
                    <h2 className="mt-2 font-display text-xl font-semibold text-foreground leading-tight">{s.title}</h2>
                  </div>
                  <p className="col-span-12 sm:col-span-9 text-muted-foreground leading-relaxed">{s.body}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground text-center">
            Last updated · {new Date().toLocaleDateString()}
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;
