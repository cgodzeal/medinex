
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8 text-center">
            Medinex Nigeria Privacy Policy
          </h1>

          <div className="prose prose-lg max-w-none">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">1. Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                Welcome to Medinex Nigeria ("Medinex", "we", "our", "us"). Medinex provides a unified health data platform that enables clinics, hospitals, laboratories, and healthcare professionals to create, store, access, and manage electronic medical records for patients across Nigeria. This Privacy Policy explains how we collect, use, share, and protect your data.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">2. Scope of This Policy</h2>
              <p className="text-gray-700 leading-relaxed mb-4">This policy applies to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Patients using Medinex services</li>
                <li>Healthcare professionals and institutions</li>
                <li>Facility administrators and medical labs</li>
                <li>Any third parties authorized by Medinex</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">3. Data We Collect</h2>
              
              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">a. Personal Information</h3>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Full name, date of birth, gender</li>
                  <li>Phone number, email, home address</li>
                  <li>Next of kin or guardian details</li>
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">b. Health Records</h3>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>Medical history, prescriptions, diagnoses</li>
                  <li>Laboratory and radiology results</li>
                  <li>Treatment history, allergies, vaccinations</li>
                </ul>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">c. Device and Usage Data</h3>
                <ul className="list-disc pl-6 text-gray-700 space-y-2">
                  <li>IP address, device ID, browser type</li>
                  <li>App usage behavior, access logs</li>
                </ul>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">4. Legal Basis for Processing</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We process your data based on:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Consent</li>
                <li>Contractual necessity</li>
                <li>Legal obligation</li>
                <li>Vital interests</li>
                <li>Public health purposes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">5. How We Use Your Data</h2>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>To create and maintain medical records</li>
                <li>For diagnosis, treatment, and consultation</li>
                <li>Appointment reminders and health alerts</li>
                <li>Communication between patient and provider</li>
                <li>System analytics and health research (anonymized)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">6. Data Sharing and Disclosure</h2>
              <p className="text-gray-700 leading-relaxed mb-4">Your data may be shared with:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Authorized doctors, labs, and facilities</li>
                <li>Government bodies (e.g., NCDC, NHIS, NDPC)</li>
                <li>Technology partners under NDAs</li>
                <li>Parents or guardians (for minors)</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4 font-medium">
                We do not sell your data to third parties.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">7. Data Retention</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We retain medical data:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>For a minimum of 10 years (per National Health Act 2014)</li>
                <li>As long as necessary for treatment or legal compliance</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">8. Your Rights</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Under the Nigeria Data Protection Act 2023, you have the right to:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Access your personal data</li>
                <li>Correct or update inaccurate records</li>
                <li>Request deletion of data</li>
                <li>Withdraw consent at any time</li>
                <li>File complaints with the Nigeria Data Protection Commission (NDPC)</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">9. Data Security</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We protect your data through:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>End-to-end encryption</li>
                <li>Role-based access controls</li>
                <li>Secure Nigerian-based cloud servers</li>
                <li>Audit logs and breach notification protocols</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">10. Children's Privacy</h2>
              <p className="text-gray-700 leading-relaxed">
                We only collect data from minors under 18 with verifiable parental or guardian consent, in accordance with the Child Rights Act 2003.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">11. Cookies and Tracking</h2>
              <p className="text-gray-700 leading-relaxed mb-4">We use cookies and analytics to:</p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Maintain sessions</li>
                <li>Analyze user behavior</li>
                <li>Personalize features</li>
              </ul>
              <p className="text-gray-700 leading-relaxed mt-4">
                You may disable cookies in your browser/app settings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">12. International Data Transfers</h2>
              <p className="text-gray-700 leading-relaxed">
                All data is currently stored in our cloud storage. If transferred abroad (e.g., for telemedicine), such transfers will comply with the NDPA 2023.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">13. Policy Updates</h2>
              <p className="text-gray-700 leading-relaxed">
                We may update this Privacy Policy periodically. Users will be notified of any material changes via email, SMS, or app notifications.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">14. Contact Us</h2>
              <div className="text-gray-700 leading-relaxed">
                <p className="font-medium">Data Protection Officer (DPO)</p>
                <p>Medinex Nigeria</p>
                <p>13 Prof Tunji Bello Street, Awoyaya, Ibeju-Lekki, Lagos</p>
                <p>📧 privacy@medinex.ng</p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">15. Governing Law</h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                This policy is governed by the laws of the Federal Republic of Nigeria, including:
              </p>
              <ul className="list-disc pl-6 text-gray-700 space-y-2">
                <li>Nigeria Data Protection Act 2023</li>
                <li>National Health Act 2014</li>
                <li>Child Rights Act 2003</li>
              </ul>
            </section>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
