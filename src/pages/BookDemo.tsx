import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { CalendarCheck, Clock, Users, ShieldCheck, Send } from 'lucide-react';

const BookDemo = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    facilityName: '',
    role: '',
    date: '',
    time: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('send-demo-booking', { body: formData });
      if (error) throw error;
      toast({
        title: 'Demo request received',
        description: "We'll confirm your booking within 24 hours.",
      });
      setFormData({ name: '', email: '', phone: '', facilityName: '', role: '', date: '', time: '', message: '' });
    } catch (err) {
      toast({
        title: 'Could not submit booking',
        description: 'Please try again or email Medinexng@gmail.com directly.',
        variant: 'destructive',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];

  const perks = [
    { icon: CalendarCheck, title: 'Pick your slot', desc: 'Choose a date and time that fits your team.' },
    { icon: Users, title: 'Live walkthrough', desc: 'A guided tour of the modules that matter to you.' },
    { icon: ShieldCheck, title: 'No commitment', desc: 'Free 30 minute session, no obligations.' },
    { icon: Clock, title: 'Quick setup', desc: 'Learn how facilities go live in days, not months.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
        <div className="absolute top-10 right-1/4 w-[400px] h-[400px] bg-secondary/8 rounded-full blur-[120px]" />
        <div className="container-responsive relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <CalendarCheck className="h-3.5 w-3.5" />
              Book a Demo
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-foreground leading-[1.05] tracking-tight mb-6">
              See Medinex in
              <br />
              <span className="text-secondary">Action.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              Schedule a personalized walkthrough with our team and discover how Medinex can transform your facility.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-12">
        <div className="container-responsive">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {perks.map((p) => (
              <div key={p.title} className="bg-card border border-border rounded-2xl p-6">
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                  <p.icon className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-muted-foreground text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-20">
        <div className="container-responsive">
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-br from-secondary/15 to-accent/10 rounded-3xl blur-md" />
            <div className="relative bg-card border border-border rounded-3xl p-8 sm:p-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Reserve Your Demo</h2>
              <p className="text-muted-foreground mb-8">Tell us a bit about you and pick a preferred date and time.</p>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <input type="text" id="name" name="name" required value={formData.name} onChange={handleChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                      placeholder="Your full name" disabled={isSubmitting} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone *</label>
                    <input type="tel" id="phone" name="phone" required value={formData.phone} onChange={handleChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                      placeholder="+234 XXX XXX XXXX" disabled={isSubmitting} />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                    placeholder="your.email@example.com" disabled={isSubmitting} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="facilityName" className="block text-sm font-medium text-foreground mb-2">Facility / Organization</label>
                    <input type="text" id="facilityName" name="facilityName" value={formData.facilityName} onChange={handleChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                      placeholder="Hospital or clinic name" disabled={isSubmitting} />
                  </div>
                  <div>
                    <label htmlFor="role" className="block text-sm font-medium text-foreground mb-2">Your Role</label>
                    <select id="role" name="role" value={formData.role} onChange={handleChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                      disabled={isSubmitting}>
                      <option value="">Select your role</option>
                      <option value="Owner / Director">Owner / Director</option>
                      <option value="Administrator">Administrator</option>
                      <option value="Doctor">Doctor</option>
                      <option value="Pharmacist">Pharmacist</option>
                      <option value="Lab Manager">Lab Manager</option>
                      <option value="IT / Operations">IT / Operations</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-foreground mb-2">Preferred Date *</label>
                    <input type="date" id="date" name="date" required min={today} value={formData.date} onChange={handleChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                      disabled={isSubmitting} />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-sm font-medium text-foreground mb-2">Preferred Time *</label>
                    <select id="time" name="time" required value={formData.time} onChange={handleChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                      disabled={isSubmitting}>
                      <option value="">Select a time (WAT)</option>
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="01:00 PM">01:00 PM</option>
                      <option value="02:00 PM">02:00 PM</option>
                      <option value="03:00 PM">03:00 PM</option>
                      <option value="04:00 PM">04:00 PM</option>
                      <option value="05:00 PM">05:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">What would you like to see?</label>
                  <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleChange}
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all resize-none"
                    placeholder="Modules of interest, questions, team size..." disabled={isSubmitting} />
                </div>

                <button type="submit" disabled={isSubmitting}
                  className="w-full bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition-all font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                  <Send className="h-5 w-5" />
                  <span>{isSubmitting ? 'Submitting...' : 'Book My Demo'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BookDemo;
