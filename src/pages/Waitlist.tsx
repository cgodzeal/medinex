import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';
import { Building2, Phone, User, Sparkles, Send } from 'lucide-react';
import Seo from "@/components/Seo";

const Waitlist = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    facilityName: '', facilityType: '', contactName: '', email: '', phone: '', location: '', message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.from('waitlist').insert({
        facility_name: formData.facilityName,
        facility_type: formData.facilityType,
        contact_name: formData.contactName,
        email: formData.email,
        phone: formData.phone,
        location: formData.location,
        message: formData.message || null,
      });
      if (error) {
        toast({ title: 'Error submitting form', description: 'Please try again.', variant: 'destructive' });
        return;
      }
      try { await supabase.functions.invoke('send-waitlist-email', { body: formData }); } catch (e) { console.error(e); }
      toast({ title: 'You are on the waitlist', description: "We'll be in touch soon." });
      setFormData({ facilityName: '', facilityType: '', contactName: '', email: '', phone: '', location: '', message: '' });
    } catch {
      toast({ title: 'Error submitting form', description: 'Unexpected error.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const input =
    'w-full px-4 py-3.5 bg-muted/60 border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground/60 transition';

  const perks = [
    { icon: Sparkles, title: 'Early Access', desc: 'Priority access when we expand.' },
    { icon: User, title: 'Personalized Setup', desc: 'Onboarding tailored to your facility.' },
    { icon: Phone, title: 'Direct Support', desc: 'A direct line to our founding team.' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Waitlist - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/waitlist"
      />
      <Header />

      <PageHero
        index="08"
        eyebrow="Waitlist"
        title={<>Join the <span className="text-secondary">Medinex waitlist.</span></>}
        description="Be among the first healthcare facilities in Nigeria to experience our unified patient records platform."
        meta={[
          { label: 'Access', value: 'Priority' },
          { label: 'Onboarding', value: 'Personalized' },
        ]}
      />

      {/* Perks ribbon */}
      <section className="border-b border-border">
        <div className="container-responsive">
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border -mx-4 sm:-mx-6 lg:-mx-8">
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
        <div className="container-responsive max-w-4xl">
          <form onSubmit={handleSubmit} className="rounded-3xl border border-border bg-card p-8 sm:p-12 space-y-10">
            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-3">A / Facility</p>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-6">About your facility</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="facilityName" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Facility Name *</label>
                  <input id="facilityName" className={input} required name="facilityName" value={formData.facilityName} onChange={onChange} disabled={isSubmitting} placeholder="Enter your facility name" />
                </div>
                <div>
                  <label htmlFor="facilityType" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Facility Type *</label>
                  <select id="facilityType" className={input} required name="facilityType" value={formData.facilityType} onChange={onChange} disabled={isSubmitting}>
                    <option value="">Select facility type</option>
                    <option value="hospital">Hospital</option>
                    <option value="clinic">Clinic</option>
                    <option value="pharmacy">Pharmacy</option>
                    <option value="laboratory">Laboratory</option>
                    <option value="diagnostic-center">Diagnostic Center</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="location" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Location *</label>
                  <input id="location" className={input} required name="location" value={formData.location} onChange={onChange} disabled={isSubmitting} placeholder="City, State (e.g. Lagos, Lagos State)" />
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-3">B / Contact</p>
              <h2 className="font-display text-2xl font-semibold text-foreground mb-6">How we reach you</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contactName" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Contact Person *</label>
                  <input id="contactName" className={input} required name="contactName" value={formData.contactName} onChange={onChange} disabled={isSubmitting} placeholder="Full name" />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Phone *</label>
                  <input id="phone" className={input} type="tel" required name="phone" value={formData.phone} onChange={onChange} disabled={isSubmitting} placeholder="+234 XXX XXX XXXX" />
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="email" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Email *</label>
                  <input id="email" className={input} type="email" required name="email" value={formData.email} onChange={onChange} disabled={isSubmitting} placeholder="contact@yourfacility.com" />
                </div>
              </div>
            </div>

            <div>
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-3">C / Notes</p>
              <label htmlFor="message" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Additional Information</label>
              <textarea id="message" className={`${input} resize-none`} rows={4} name="message" value={formData.message} onChange={onChange} disabled={isSubmitting} placeholder="Tell us about your specific needs or questions..." />
            </div>

            <button type="submit" disabled={isSubmitting} className="w-full inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition font-semibold disabled:opacity-50">
              <Send className="h-4 w-4" />
              {isSubmitting ? 'Submitting...' : 'Join waitlist'}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Waitlist;
