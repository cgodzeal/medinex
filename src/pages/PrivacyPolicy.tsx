import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';
import Seo from "@/components/Seo";

const sections = [
  { n: '01', title: 'Introduction', body: (
    <p>Welcome to Medinex Nigeria (Medinex, we, our, us). Medinex provides a unified health data platform that enables clinics, hospitals, laboratories, and healthcare professionals to create, store, access, and manage electronic medical records for patients across Nigeria. This Privacy Policy explains how we collect, use, share, and protect your data.</p>
  )},
  { n: '02', title: 'Scope of This Policy', body: (
    <>
      <p>This policy applies to:</p>
      <ul>
        <li>Patients using Medinex services</li>
        <li>Healthcare professionals and institutions</li>
        <li>Facility administrators and medical labs</li>
        <li>Any third parties authorized by Medinex</li>
      </ul>
    </>
  )},
  { n: '03', title: 'Data We Collect', body: (
    <>
      <p className="font-semibold text-foreground">a. Personal Information</p>
      <ul><li>Full name, date of birth, gender</li><li>Phone number, email, home address</li><li>Next of kin or guardian details</li></ul>
      <p className="font-semibold text-foreground mt-5">b. Health Records</p>
      <ul><li>Medical history, prescriptions, diagnoses</li><li>Laboratory and radiology results</li><li>Treatment history, allergies, vaccinations</li></ul>
      <p className="font-semibold text-foreground mt-5">c. Device and Usage Data</p>
      <ul><li>IP address, device ID, browser type</li><li>App usage behavior, access logs</li></ul>
    </>
  )},
  { n: '04', title: 'Legal Basis for Processing', body: (
    <><p>We process your data based on:</p><ul><li>Consent</li><li>Contractual necessity</li><li>Legal obligation</li><li>Vital interests</li><li>Public health purposes</li></ul></>
  )},
  { n: '05', title: 'How We Use Your Data', body: (
    <ul><li>To create and maintain medical records</li><li>For diagnosis, treatment and consultation</li><li>Appointment reminders and health alerts</li><li>Communication between patient and provider</li><li>System analytics and health research (anonymized)</li></ul>
  )},
  { n: '06', title: 'Data Sharing and Disclosure', body: (
    <><p>Your data may be shared with:</p><ul><li>Authorized doctors, labs and facilities</li><li>Government bodies (NCDC, NHIS, NDPC)</li><li>Technology partners under NDAs</li><li>Parents or guardians (for minors)</li></ul><p className="font-medium text-foreground">We do not sell your data to third parties.</p></>
  )},
  { n: '07', title: 'Data Retention', body: (
    <><p>We retain medical data:</p><ul><li>For a minimum of 10 years (per National Health Act 2014)</li><li>As long as necessary for treatment or legal compliance</li></ul></>
  )},
  { n: '08', title: 'Your Rights', body: (
    <><p>Under the Nigeria Data Protection Act 2023, you have the right to:</p><ul><li>Access your personal data</li><li>Correct or update inaccurate records</li><li>Request deletion of data</li><li>Withdraw consent at any time</li><li>File complaints with the Nigeria Data Protection Commission (NDPC)</li></ul></>
  )},
  { n: '09', title: 'Data Security', body: (
    <><p>We protect your data through:</p><ul><li>End to end encryption</li><li>Role based access controls</li><li>Secure Nigerian-based cloud servers</li><li>Audit logs and breach notification protocols</li></ul></>
  )},
  { n: '10', title: "Children's Privacy", body: (
    <p>We only collect data from minors under 18 with verifiable parental or guardian consent, in accordance with the Child Rights Act 2003.</p>
  )},
  { n: '11', title: 'Cookies and Tracking', body: (
    <><p>We use cookies and analytics to maintain sessions, analyze user behavior, and personalize features. You may disable cookies in your browser or app settings.</p></>
  )},
  { n: '12', title: 'International Data Transfers', body: (
    <p>All data is currently stored in our cloud storage. If transferred abroad (for telemedicine), such transfers will comply with the NDPA 2023.</p>
  )},
  { n: '13', title: 'Policy Updates', body: (
    <p>We may update this Privacy Policy periodically. Users will be notified of any material changes via email, SMS or app notifications.</p>
  )},
  { n: '14', title: 'Contact Us', body: (
    <><p className="font-medium text-foreground">Data Protection Officer (DPO)</p><p>Medinex Nigeria</p><p>13 Prof Tunji Bello Street, Awoyaya, Ibeju-Lekki, Lagos</p><p>privacy@medinex.ng</p></>
  )},
  { n: '15', title: 'Governing Law', body: (
    <><p>This policy is governed by the laws of the Federal Republic of Nigeria, including:</p><ul><li>Nigeria Data Protection Act 2023</li><li>National Health Act 2014</li><li>Child Rights Act 2003</li></ul></>
  )},
];

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Privacy Policy - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/privacy"
      />
      <Header />

      <PageHero
        index="06"
        eyebrow="Privacy Policy"
        title={<>How we handle <span className="text-secondary">your data.</span></>}
        description="Medinex Nigeria's commitments to transparency, security and your rights as a patient or facility."
        meta={[
          { label: 'Last updated', value: new Date().toLocaleDateString() },
          { label: 'Jurisdiction', value: 'Nigeria · NDPA 2023' },
        ]}
      />

      <section className="py-20 sm:py-28">
        <div className="container-responsive">
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            {/* TOC sticky */}
            <aside className="hidden lg:block col-span-3">
              <div className="sticky top-28">
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary mb-4">Contents</p>
                <ul className="space-y-2 text-sm">
                  {sections.map((s) => (
                    <li key={s.n}>
                      <a href={`#sec-${s.n}`} className="text-muted-foreground hover:text-secondary transition flex gap-3">
                        <span className="font-mono text-secondary/70 w-6">{s.n}</span>
                        {s.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>

            <div className="col-span-12 lg:col-span-9 space-y-px bg-border rounded-3xl overflow-hidden">
              {sections.map((s) => (
                <article key={s.n} id={`sec-${s.n}`} className="bg-background p-8 sm:p-12 scroll-mt-24">
                  <div className="grid grid-cols-12 gap-6">
                    <div className="col-span-12 sm:col-span-3">
                      <span className="font-mono text-xs tracking-[0.3em] uppercase text-secondary">{s.n}</span>
                      <h2 className="mt-2 font-display text-xl sm:text-2xl font-semibold text-foreground leading-tight">
                        {s.title}
                      </h2>
                    </div>
                    <div className="col-span-12 sm:col-span-9 prose prose-sm max-w-none text-muted-foreground prose-ul:list-disc prose-ul:pl-5 prose-p:leading-relaxed space-y-3">
                      {s.body}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
