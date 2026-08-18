import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';
import { CalendarCheck, Clock, Users, ShieldCheck, Send } from 'lucide-react';
import Seo from "@/components/Seo";

const BookDemo = () => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', facilityName: '', role: '', date: '', time: '', message: '',
  });

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('send-demo-booking', { body: formData });
      if (error) throw error;
      toast({ title: 'Demo request received', description: "We'll confirm within 24 hours." });
      setFormData({ name: '', email: '', phone: '', facilityName: '', role: '', date: '', time: '', message: '' });
    } catch {
      toast({ title: 'Could not submit booking', description: 'Please try again or email medinexng@gmail.com.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const today = new Date().toISOString().split('T')[0];
  const perks = [
    { icon: CalendarCheck, title: 'Pick your slot', desc: 'Choose a date and time that fits your team.' },
    { icon: Users, title: 'Live walkthrough', desc: 'A guided tour of the modules that matter to you.' },
    { icon: ShieldCheck, title: 'No commitment', desc: 'Free 30 minute session, no obligation.' },
    { icon: Clock, title: 'Quick setup', desc: 'Learn how facilities go live in days.' },
  ];

  const input =
    'w-full px-4 py-3.5 bg-muted/60 border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground/60 transition';

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Book a Demo - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/book-demo"
      />
      <Header />

      <PageHero
        index="04"
        eyebrow="Book a Demo"
        title={<>See Medinex in <span className="text-secondary">action.</span></>}
        description="A 30 minute walkthrough tailored to your facility. We will show you exactly how to go live."
        meta={[
          { label: 'Duration', value: '30 minutes' },
          { label: 'Format', value: 'Live · Online' },
          { label: 'Cost', value: 'Free' },
        ]}
      />

      {/* Perks ribbon */}
      <section className="border-b border-border">
        <div className="container-responsive">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border -mx-4 sm:-mx-6 lg:-mx-8">
            {perks.map((p, i) => (
              <div key={p.title} className="p-6 sm:p-8">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground/60">0{i + 1}</span>
                  <p.icon className="h-4 w-4 text-secondary" />
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-snug">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-20 sm:py-28">
        <div className="container-responsive">
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            <aside className="col-span-12 lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-4">05 / Reserve</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-6">
                Pick a slot that works for your team.
              </h2>
              <p className="text-muted-foreground leading-relaxed">
                Share a bit about your facility and preferred time. We will confirm by email and send a calendar invite with a meeting link.
              </p>
              <div className="mt-8 rounded-2xl border border-border bg-card p-6">
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary mb-3">What to expect</p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>· A confirmation email within 24 hours</li>
                  <li>· A short pre-call to scope your facility</li>
                  <li>· Tailored walkthrough of relevant modules</li>
                </ul>
              </div>
            </aside>

            <div className="col-span-12 lg:col-span-8">
              <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-8 sm:p-10 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Full Name *</label>
                    <input id="name" className={input} required name="name" value={formData.name} onChange={onChange} disabled={isSubmitting} placeholder="Your full name" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Phone *</label>
                    <input id="phone" className={input} type="tel" required name="phone" value={formData.phone} onChange={onChange} disabled={isSubmitting} placeholder="+234 XXX XXX XXXX" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Email *</label>
                  <input id="email" className={input} type="email" required name="email" value={formData.email} onChange={onChange} disabled={isSubmitting} placeholder="your.email@example.com" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="facilityName" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Facility / Organization</label>
                    <input id="facilityName" className={input} name="facilityName" value={formData.facilityName} onChange={onChange} disabled={isSubmitting} placeholder="Hospital or clinic name" />
                  </div>
                  <div>
                    <label htmlFor="role" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Your Role</label>
                    <select id="role" className={input} name="role" value={formData.role} onChange={onChange} disabled={isSubmitting}>
                      <option value="">Select your role</option>
                      <option>Owner / Director</option>
                      <option>Administrator</option>
                      <option>Doctor</option>
                      <option>Pharmacist</option>
                      <option>Lab Manager</option>
                      <option>IT / Operations</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="date" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Preferred Date *</label>
                    <input id="date" className={input} type="date" required min={today} name="date" value={formData.date} onChange={onChange} disabled={isSubmitting} />
                  </div>
                  <div>
                    <label htmlFor="time" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Preferred Time (WAT) *</label>
                    <select id="time" className={input} required name="time" value={formData.time} onChange={onChange} disabled={isSubmitting}>
                      <option value="">Select a time</option>
                      {['09:00 AM','10:00 AM','11:00 AM','12:00 PM','01:00 PM','02:00 PM','03:00 PM','04:00 PM','05:00 PM'].map(t => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">What would you like to see?</label>
                  <textarea id="message" className={`${input} resize-none`} rows={4} name="message" value={formData.message} onChange={onChange} disabled={isSubmitting} placeholder="Modules of interest, questions, team size..." />
                </div>
                <button type="submit" disabled={isSubmitting} className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition font-semibold disabled:opacity-50">
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Submitting...' : 'Book my demo'}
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
