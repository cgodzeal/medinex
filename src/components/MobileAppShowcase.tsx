import { Smartphone, Calendar, MessageSquare, ArrowRight } from 'lucide-react';

const MobileAppShowcase = () => {
  const capabilities = [
    {
      icon: Smartphone,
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
          {/* Phone mockup */}
          <div className="relative flex justify-center">
            <div className="relative w-64 sm:w-72">
              {/* Phone frame */}
              <div className="bg-primary rounded-[2.5rem] p-3 shadow-2xl shadow-primary/20">
                <div className="bg-card rounded-[2rem] overflow-hidden">
                  {/* Status bar */}
                  <div className="bg-secondary h-24 flex items-end pb-4 px-6">
                    <div>
                      <p className="text-secondary-foreground/70 text-xs font-medium">Welcome back,</p>
                      <h3 className="text-secondary-foreground font-bold text-lg">Sarah</h3>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-5 space-y-4">
                    <div className="bg-secondary/10 border border-secondary/20 rounded-xl p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="w-2 h-2 bg-secondary rounded-full"></div>
                        <span className="text-xs font-semibold text-foreground">Next Appointment</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Dr. Adebayo — 2:00 PM Today</p>
                    </div>

                    <div className="space-y-3">
                      {['Lab Results Ready', 'Prescription Refill'].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 bg-muted rounded-xl p-3">
                          <div className="w-8 h-8 bg-secondary/10 rounded-lg flex items-center justify-center">
                            <div className="w-3 h-3 bg-secondary/40 rounded"></div>
                          </div>
                          <div>
                            <div className="text-xs font-medium text-foreground">{item}</div>
                            <div className="w-20 h-1.5 bg-border rounded mt-1"></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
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

            <div className="mt-10">
              <div className="inline-flex items-center gap-2 bg-muted text-muted-foreground px-6 py-3 rounded-xl font-medium">
                <Smartphone className="h-4 w-4" />
                Coming Soon to App Stores
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppShowcase;