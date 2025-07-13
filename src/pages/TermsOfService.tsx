
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FileText } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen">
      <Header />
      
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="bg-blue-600 p-3 rounded-full">
                <FileText className="h-8 w-8 text-white" />
              </div>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Terms of Service
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Please read these terms carefully before using Medinex Nigeria's platform
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-lg shadow-sm border p-8 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptance of Terms</h2>
              <p className="text-gray-600">
                By accessing or using Medinex Nigeria's platform, you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree, do not use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Services Provided</h2>
              <p className="text-gray-600">
                Medinex offers electronic health record storage, appointment scheduling, medical notifications, and secure communication between patients and healthcare providers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Eligibility</h2>
              <p className="text-gray-600">
                Users must be at least 18 years old or have parental/guardian consent if underage. Healthcare providers must be licensed and verified before accessing patient data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Account Registration</h2>
              <p className="text-gray-600">
                To access services, you must register with accurate information. You are responsible for maintaining the confidentiality of your account credentials.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Patient Responsibilities</h2>
              <p className="text-gray-600">
                Patients must provide truthful health information and follow medical advice given by licensed professionals using the platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Healthcare Provider Responsibilities</h2>
              <p className="text-gray-600">
                Providers must comply with Nigerian medical laws, keep records confidential, and use Medinex only for legitimate healthcare purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Data Privacy</h2>
              <p className="text-gray-600">
                All user data is protected under the Nigeria Data Protection Act 2023. By using Medinex, you consent to the collection and use of your data as outlined in our Privacy Policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Intellectual Property</h2>
              <p className="text-gray-600">
                Medinex and its content (software, logo, text) are protected by intellectual property laws. You may not copy, modify, or distribute our materials without permission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Prohibited Activities</h2>
              <p className="text-gray-600">
                You may not misuse the platform, attempt unauthorized access, or use the service for unlawful purposes.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Termination</h2>
              <p className="text-gray-600">
                We may suspend or terminate access to Medinex for violations of these terms or any unauthorized use. You may also stop using the service at any time.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Disclaimers</h2>
              <p className="text-gray-600">
                Medinex is not a substitute for professional medical judgment. We are not responsible for clinical decisions made using our platform.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Limitation of Liability</h2>
              <p className="text-gray-600">
                Medinex is not liable for indirect or incidental damages. Our total liability will not exceed the amount paid to us for services, if any.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Changes to Terms</h2>
              <p className="text-gray-600">
                We may update these terms at any time. Continued use of the service constitutes acceptance of the revised terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Governing Law</h2>
              <p className="text-gray-600">
                These terms are governed by the laws of the Federal Republic of Nigeria.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contact</h2>
              <div className="text-gray-600 space-y-2">
                <p>For questions or support, contact:</p>
                <div>
                  <p className="font-semibold">Medinex Nigeria</p>
                  <p>13 Prof Tunji Bello Street, Awoyaya, Ibeju-Lekki, Lagos</p>
                  <p>📧 support@medinex.ng</p>
                </div>
              </div>
            </section>

            <div className="border-t pt-8 mt-8">
              <p className="text-sm text-gray-500 text-center">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default TermsOfService;
