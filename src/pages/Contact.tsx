import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { supabase } from '@/integrations/supabase/client';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Mail, Phone, MapPin, Clock, Send, MessageSquare } from 'lucide-react';

const ContactInfoCard = ({ icon: Icon, color, title, children }: { icon: any; color: string; title: string; children: React.ReactNode }) => (
  <div className="group relative">
    <div className="absolute -inset-0.5 bg-gradient-to-br from-secondary/20 to-accent/10 rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative bg-card border border-border rounded-2xl p-6 flex items-start gap-5 h-full">
      <div className={`w-12 h-12 rounded-xl ${color} flex items-center justify-center shrink-0`}>
        <Icon className="h-5 w-5 text-secondary" />
      </div>
      <div>
        <h3 className="font-display font-semibold text-foreground mb-1">{title}</h3>
        <div className="text-muted-foreground text-sm space-y-0.5">{children}</div>
      </div>
    </div>
  </div>
);

const FAQItem = ({ question, answer }: { question: string; answer: string }) => (
  <div className="group relative">
    <div className="absolute -inset-0.5 bg-gradient-to-br from-secondary/10 to-transparent rounded-2xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    <div className="relative bg-card border border-border rounded-2xl p-7 hover:border-secondary/30 transition-all duration-300">
      <h3 className="font-display font-semibold text-foreground mb-3">{question}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{answer}</p>
    </div>
  </div>
);

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const { error } = await supabase
        .from('contacts')
        .insert({
          name: formData.name,
          email: formData.email,
          phone: formData.phone || null,
          subject: formData.subject,
          message: formData.message
        });

      if (error) {
        toast({
          title: "Error sending message",
          description: "There was an issue sending your message. Please try again.",
          variant: "destructive",
        });
        return;
      }

      try {
        await supabase.functions.invoke('send-contact-email', {
          body: formData
        });
      } catch (emailError) {
        console.error('Email sending error:', emailError);
      }

      toast({
        title: "Message sent successfully!",
        description: "We'll get back to you within 24 hours.",
      });

      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (error) {
      toast({
        title: "Error sending message",
        description: "There was an unexpected error. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero - Asymmetric */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
        <div className="absolute top-10 left-1/3 w-[400px] h-[400px] bg-secondary/8 rounded-full blur-[120px]" />
        
        <div className="container-responsive relative z-10">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <MessageSquare className="h-3.5 w-3.5" />
              Let's Talk
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-foreground leading-[1.05] tracking-tight mb-6">
              We'd Love to
              <br />
              <span className="text-secondary">Hear From You.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              Get in touch with our team. We're here to help transform your healthcare facility.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="pb-12">
        <div className="container-responsive">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <ContactInfoCard icon={Mail} color="bg-secondary/10" title="Email">
              <p>medinexng@gmail.com</p>
              <p>support@medinex.ng</p>
            </ContactInfoCard>
            <ContactInfoCard icon={Phone} color="bg-secondary/10" title="Phone">
              <p>08057979028</p>
              <p>07037592405</p>
            </ContactInfoCard>
            <ContactInfoCard icon={MapPin} color="bg-secondary/10" title="Address">
              <p>13 Tunji Bello Street Awoyaya,<br />Off Lekki-Epe Expressway, Lagos</p>
            </ContactInfoCard>
            <ContactInfoCard icon={Clock} color="bg-secondary/10" title="Hours">
              <p>Mon to Fri: 8 AM - 6 PM</p>
              <p>Saturday: 9 AM - 2 PM</p>
            </ContactInfoCard>
          </div>
        </div>
      </section>

      {/* Form Section - Full width card */}
      <section className="py-12 md:py-20">
        <div className="container-responsive">
          <div className="relative group max-w-3xl mx-auto">
            <div className="absolute -inset-1 bg-gradient-to-br from-secondary/15 to-accent/10 rounded-3xl blur-md" />
            <div className="relative bg-card border border-border rounded-3xl p-8 sm:p-12">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-2">Send us a Message</h2>
              <p className="text-muted-foreground mb-8">Fill out the form below and we'll respond within 24 hours.</p>
              
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Full Name *</label>
                    <input
                      type="text" id="name" name="name" required
                      value={formData.name} onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground transition-all"
                      placeholder="Your full name" disabled={isSubmitting}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">Phone</label>
                    <input
                      type="tel" id="phone" name="phone"
                      value={formData.phone} onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground transition-all"
                      placeholder="+234 XXX XXX XXXX" disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Email Address *</label>
                  <input
                    type="email" id="email" name="email" required
                    value={formData.email} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground transition-all"
                    placeholder="your.email@example.com" disabled={isSubmitting}
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-foreground mb-2">Subject *</label>
                  <select
                    id="subject" name="subject" required
                    value={formData.subject} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground transition-all"
                    disabled={isSubmitting}
                  >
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
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message *</label>
                  <textarea
                    id="message" name="message" rows={5} required
                    value={formData.message} onChange={handleInputChange}
                    className="w-full px-4 py-3 bg-muted border border-border rounded-xl focus:ring-2 focus:ring-secondary focus:border-transparent text-foreground placeholder:text-muted-foreground transition-all resize-none"
                    placeholder="Tell us how we can help you..." disabled={isSubmitting}
                  />
                </div>

                <button
                  type="submit" disabled={isSubmitting}
                  className="w-full bg-secondary text-secondary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition-all font-semibold text-lg flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-5 w-5" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container-responsive">
          <div className="text-center mb-14">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">FAQ</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-primary-foreground mt-3">
              Common Questions
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
            <FAQItem 
              question="How long does implementation take?" 
              answer="Most facilities are up and running within 2-4 weeks, depending on size and complexity."
            />
            <FAQItem 
              question="Is my data secure?" 
              answer="Yes, we use bank-level encryption and comply with international healthcare data standards."
            />
            <FAQItem 
              question="Do you offer training?" 
              answer="Absolutely! We provide comprehensive training for all staff members and ongoing support."
            />
            <FAQItem 
              question="What's the pricing structure?" 
              answer="We offer flexible pricing based on facility size and features needed. Contact us for a custom quote."
            />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
