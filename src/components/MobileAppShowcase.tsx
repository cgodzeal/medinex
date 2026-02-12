import { FileText, Calendar, MessageSquare, ArrowRight } from 'lucide-react';
import mobileAppImg from '@/assets/mobile-app-screenshot.jpg';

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

  return (
    <section className="py-20 sm:py-32 bg-muted/50">
      <div className="container-responsive">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-16 items-center">
          {/* Mobile App Screenshot */}
           <div className="relative flex justify-center">
             <div className="relative w-72 sm:w-80">
               <div className="rounded-3xl overflow-hidden shadow-2xl shadow-primary/30 border-8 border-primary">
                 <img
                   src={mobileAppImg}
                   alt="Medinex mobile app showing hospital dashboard with patient metrics and hospital information"
                   className="w-full h-auto"
                   loading="lazy"
                 />
               </div>
               
               {/* Decorative elements */}
               <div className="absolute -top-8 -right-8 w-24 h-24 bg-accent/20 rounded-full blur-2xl"></div>
               <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/10 rounded-full blur-3xl"></div>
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