import { FileText, Calendar, MessageSquare, UserPlus, HeadphonesIcon, Settings } from 'lucide-react';
import mobileAppImg from '@/assets/mobile-app-screenshot.jpg';
import registrationImg from '@/assets/registration-screenshot.jpg';
import supportImg from '@/assets/support-screenshot.jpg';
import settingsImg from '@/assets/settings-screenshot.jpg';

const MobileAppShowcase = () => {
  const capabilities = [
    {
      icon: FileText,
      title: 'Complete Medical Records',
      description: 'Access your entire medical history from all healthcare providers in one secure location.',
    },
    {
      icon: Calendar,
      title: 'Easy Appointment Booking',
      description: 'Schedule appointments with doctors, receive reminders, and manage your healthcare calendar.',
    },
    {
      icon: MessageSquare,
      title: 'Direct Doctor Communication',
      description: 'Chat securely with your healthcare providers, ask questions, and get medical advice.',
    },
  ];

  const mobileScreens = [
    { image: mobileAppImg, alt: "Medinex mobile dashboard", label: "Dashboard" },
    { image: registrationImg, alt: "Medinex registration flow with role selection", label: "Easy Onboarding" },
    { image: supportImg, alt: "Live support chat with hospital information", label: "Live Support" },
    { image: settingsImg, alt: "Account settings with profile picture management", label: "Account Settings" },
  ];

  return (
    <section className="py-20 sm:py-32 bg-muted/50">
      <div className="container-responsive">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Mobile App Screenshots Grid */}
          <div className="relative flex justify-center">
            <div className="grid grid-cols-2 gap-4 w-full max-w-md">
              {mobileScreens.map((screen, i) => (
                <div key={i} className="relative group">
                  <div className="rounded-2xl overflow-hidden shadow-xl shadow-primary/10 border-4 border-primary/80 transition-transform duration-300 group-hover:-translate-y-1">
                    <img
                      src={screen.image}
                      alt={screen.alt}
                      className="w-full h-auto"
                      loading="lazy"
                    />
                  </div>
                  <p className="text-center text-sm font-medium text-muted-foreground mt-2">{screen.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Features list */}
          <div>
            <p className="text-secondary font-semibold text-sm tracking-wide uppercase mb-3">Mobile Experience</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground leading-tight mb-4">
              Healthcare at your fingertips
            </h2>
            <p className="text-muted-foreground text-lg mb-10 max-w-lg">
              The Medinex mobile app puts your entire healthcare journey in your pocket — records, appointments, and provider communication.
            </p>

            <div className="space-y-8">
              {capabilities.map((cap, i) => (
                <div key={i} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                    <cap.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">{cap.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{cap.description}</p>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppShowcase;