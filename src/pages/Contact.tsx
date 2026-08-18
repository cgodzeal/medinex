import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';
import { Mail, Phone, MapPin, Clock, Send, ArrowUpRight } from 'lucide-react';
import Seo from "@/components/Seo";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const { error } = await supabase.functions.invoke('send-contact-email', { body: formData });
      if (error) throw error;
      toast({ title: 'Message sent', description: "We'll get back to you within 24 hours." });
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch {
      toast({ title: 'Error sending message', description: 'Please try again or email medinexng@gmail.com.', variant: 'destructive' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const channels = [
    { icon: Mail, label: 'Email', primary: 'medinexng@gmail.com', secondary: 'support@medinex.ng' },
    { icon: Phone, label: 'Phone', primary: '08057979028', secondary: '07037592405' },
    { icon: MapPin, label: 'Studio', primary: '13 Tunji Bello Street, Awoyaya', secondary: 'Lekki-Epe Expressway, Lagos' },
    { icon: Clock, label: 'Hours', primary: 'Mon to Fri · 8a to 6p', secondary: 'Saturday · 9a to 2p' },
  ];

  const input =
    'w-full px-4 py-3.5 bg-muted/60 border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground/60 transition';

  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Contact - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/contact"
      />
      <Header />

      <PageHero
        index="03"
        eyebrow="Contact"
        title={<>We would love to <span className="text-secondary">hear from you.</span></>}
        description="Talk to our team about facility onboarding, partnerships, integrations, or anything in between."
        meta={[
          { label: 'Response time', value: '< 24 hours' },
          { label: 'Based in', value: 'Lagos, NG' },
        ]}
      />

      {/* Channels strip */}
      <section className="border-b border-border">
        <div className="container-responsive">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-border -mx-4 sm:-mx-6 lg:-mx-8">
            {channels.map((c, i) => (
              <div key={c.label} className="p-6 sm:p-8 group">
                <div className="flex items-center justify-between mb-5">
                  <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground/60">
                    0{i + 1} / {c.label}
                  </span>
                  <c.icon className="h-4 w-4 text-secondary" />
                </div>
                <p className="text-foreground font-medium leading-snug">{c.primary}</p>
                <p className="text-sm text-muted-foreground mt-1 leading-snug">{c.secondary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form + side panel */}
      <section className="py-20 sm:py-28">
        <div className="container-responsive">
          <div className="grid grid-cols-12 gap-8 lg:gap-12">
            <aside className="col-span-12 lg:col-span-4">
              <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-4">04 / Get in touch</p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-foreground leading-tight mb-6">
                Tell us about your facility.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Whether you run a single clinic or a hospital group, we will tailor a path that fits your team and your patients.
              </p>
              <div className="rounded-2xl bg-primary text-primary-foreground p-6">
                <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-secondary mb-3">Direct line</p>
                <a href="mailto:medinexng@gmail.com" className="group inline-flex items-center gap-2 text-lg font-medium hover:text-secondary transition">
                  medinexng@gmail.com
                  <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                </a>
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
                    <label htmlFor="phone" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Phone</label>
                    <input id="phone" className={input} type="tel" name="phone" value={formData.phone} onChange={onChange} disabled={isSubmitting} placeholder="+234 XXX XXX XXXX" />
                  </div>
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Email *</label>
                  <input id="email" className={input} type="email" required name="email" value={formData.email} onChange={onChange} disabled={isSubmitting} placeholder="your.email@example.com" />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Subject *</label>
                  <select id="subject" className={input} required name="subject" value={formData.subject} onChange={onChange} disabled={isSubmitting}>
                    <option value="">Select a subject</option>
                    <option value="general">General Inquiry</option>
                    <option value="demo">Request a Demo</option>
                    <option value="support">Technical Support</option>
                    <option value="partnership">Partnership</option>
                    <option value="pricing">Pricing Information</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-xs font-mono tracking-widest uppercase text-muted-foreground mb-2">Message *</label>
                  <textarea id="message" className={`${input} resize-none`} rows={5} required name="message" value={formData.message} onChange={onChange} disabled={isSubmitting} placeholder="Tell us how we can help..." />
                </div>
                <button type="submit" disabled={isSubmitting} className="group w-full inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition font-semibold disabled:opacity-50">
                  <Send className="h-4 w-4" />
                  {isSubmitting ? 'Sending...' : 'Send message'}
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

export default Contact;
