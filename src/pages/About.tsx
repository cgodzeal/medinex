import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Heart, Users, Target, Globe, Shield, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero - Split diagonal layout */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 via-transparent to-accent/5" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-secondary/8 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px]" />
        
        <div className="container-responsive relative z-10">
          <div className="max-w-4xl">
            <span className="inline-flex items-center gap-2 bg-secondary/10 text-secondary px-4 py-1.5 rounded-full text-sm font-medium mb-8">
              <Sparkles className="h-3.5 w-3.5" />
              Our Story
            </span>
            <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-foreground leading-[1.05] tracking-tight mb-8">
              Reimagining Healthcare
              <br />
              <span className="text-secondary">for Nigeria.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl leading-relaxed">
              Revolutionizing Nigeria's healthcare system through unified patient records 
              and seamless medical communication — one facility at a time.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision - Overlapping cards */}
      <section className="py-16 md:py-24">
        <div className="container-responsive">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-br from-secondary/20 to-accent/10 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-card border border-border rounded-3xl p-10 md:p-14 h-full">
                <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-8">
                  <Target className="h-7 w-7 text-secondary" />
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Our Mission</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To empower healthcare providers and patients across Nigeria with secure, accessible, and unified medical records that improve diagnosis, treatment, and continuity of care through innovative digital health solutions.
                </p>
              </div>
            </div>
            
            <div className="relative group lg:mt-12">
              <div className="absolute -inset-1 bg-gradient-to-br from-accent/20 to-secondary/10 rounded-3xl blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative bg-card border border-border rounded-3xl p-10 md:p-14 h-full">
                <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-8">
                  <Globe className="h-7 w-7 text-accent" />
                </div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Our Vision</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  To become Nigeria's leading digital health infrastructure — connecting every clinic, hospital, and lab through a seamless patient information system that drives smarter healthcare decisions, nationwide health equity, and life-saving outcomes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values - Horizontal scrolling feel */}
      <section className="py-16 md:py-24 bg-primary">
        <div className="container-responsive">
          <div className="text-center mb-16">
            <span className="text-secondary font-semibold text-sm tracking-wide uppercase">What Drives Us</span>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground mt-3">Our Core Values</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative bg-primary-foreground/5 border border-primary-foreground/10 rounded-3xl p-10 text-center hover:border-secondary/40 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-6">
                <Heart className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-4">Patient-Centered</h3>
              <p className="text-primary-foreground/60 leading-relaxed">
                Every decision we make is focused on improving patient outcomes and healthcare experiences.
              </p>
            </div>
            
            <div className="relative bg-primary-foreground/5 border border-primary-foreground/10 rounded-3xl p-10 text-center hover:border-secondary/40 transition-all duration-300 md:-mt-6">
              <div className="w-16 h-16 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-6">
                <Shield className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-4">Security First</h3>
              <p className="text-primary-foreground/60 leading-relaxed">
                We implement the highest standards of data security and privacy protection for every record.
              </p>
            </div>
            
            <div className="relative bg-primary-foreground/5 border border-primary-foreground/10 rounded-3xl p-10 text-center hover:border-secondary/40 transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-secondary/15 flex items-center justify-center mx-auto mb-6">
                <Users className="h-8 w-8 text-secondary" />
              </div>
              <h3 className="font-display text-xl font-semibold text-primary-foreground mb-4">Collaboration</h3>
              <p className="text-primary-foreground/60 leading-relaxed">
                We believe in bringing healthcare providers together for better, coordinated patient care.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-28">
        <div className="container-responsive">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-secondary to-accent p-12 sm:p-16 text-center">
            <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/10 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-primary/20 rounded-full blur-[60px]" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h3 className="font-display text-3xl sm:text-4xl font-bold text-secondary-foreground mb-4">
                Join Us in Transforming Healthcare
              </h3>
              <p className="text-lg text-secondary-foreground/80 mb-8">
                Be part of the movement for secure, connected healthcare across Nigeria.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl hover:opacity-90 transition-all font-semibold text-lg"
              >
                Get in Touch
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
