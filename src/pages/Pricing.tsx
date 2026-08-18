import { Check, Sparkles, Zap, Building2, Gift, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero, SectionHeading } from '@/components/ui/page-shell';
import Seo from "@/components/Seo";

const basicFeatures = [
  'Inventory Management','Staff Management','Laboratory Management','Pharmacy Management',
  'Laboratory Network','Pharmacy Network','Hospital Network','Financial Management',
  'Referral System','Wallet','Messaging',
];
const standardFeatures = [
  'Everything in Basic Plan','Multi Branch / Multi Facility Support','Department Specific Access & Permissions',
  'Role Based Access Control','Advanced Financial Management','Hospital Specific Alerts & Notifications',
  'Insurance & HMO Workflow Support','Custom Reports','Management Dashboard & KPIs','Audit Logs & User Activity Tracking',
  'AI Assistant for Clinical & Administrative Tasks','Priority Support',
];
const enterpriseFeatures = [
  'Everything in Standard Plan','App White Labelling with Hospital Name, Logo & Colors','Custom Login Screen & Branded Interface',
  'Hospital Branded Reports, Receipts & Invoices','Geo Fencing Access Restriction','Approved Device Access Restriction',
  'Hospital Network / IP Restriction','Central Admin Dashboard for Hospital Groups','Custom Workflows & Approval Processes',
  'Advanced Custom Role Management','Custom Dashboards & KPIs','Hospital Specific Reporting System',
  'Local Language Support (English, Pidgin, Yoruba, Hausa, Igbo)','Custom Patient Portal','Custom Billing Rules & Pricing Structures',
  'Insurance & HMO Workflow Customization','Integration with Laboratory Machines & Devices','Integration with Accounting & Payment Systems',
  'Custom Backup & Recovery Policies','Dedicated Enterprise Support & SLA','Priority Feature Requests','Custom Modules Development',
  'Custom Domain Support','Full Data Ownership & Export Controls',
];

type Plan = {
  index: string;
  name: string;
  tagline: string;
  price: string;
  priceSuffix?: string;
  features: string[];
  cta: string;
  ctaHref: string;
  icon: typeof Sparkles;
  highlighted?: boolean;
  badge?: string;
};

const plans: Plan[] = [
  { index: '01', name: 'Basic', tagline: 'Essentials to digitise your facility operations.', price: '₦10,000', priceSuffix: '/ month', features: basicFeatures, cta: 'Get Started', ctaHref: 'https://hospitalrecords.lovable.app/auth', icon: Sparkles },
  { index: '02', name: 'Standard', tagline: 'For growing clinics, labs, pharmacies and hospitals.', price: '₦25,000', priceSuffix: '/ month', features: standardFeatures, cta: 'Get Started', ctaHref: 'https://hospitalrecords.lovable.app/auth', icon: Zap, highlighted: true, badge: 'Most Popular' },
  { index: '03', name: 'Enterprise', tagline: 'For hospital groups, HMOs and large organisations.', price: 'Custom', features: enterpriseFeatures, cta: 'Contact Sales', ctaHref: '/contact', icon: Building2 },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Seo
        title="Pricing - Medinex, Health Infactstructure for Africa."
        description="The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa. One platform, complete records."
        path="/pricing"
        jsonLd={{"@context": "https://schema.org", "@type": "Product", "name": "Medinex Healthcare Platform", "description": "The connected health data infrastructure for hospitals, clinics, pharmacies, laboratories, dental and eye clinics across Africa.", "brand": {"@type": "Brand", "name": "Medinex"}, "offers": [{"@type": "Offer", "name": "Basic", "price": "10000", "priceCurrency": "NGN", "url": "https://medinex.lovable.app/pricing", "description": "Core records, appointments and billing for smaller facilities, with free setup and training.", "availability": "https://schema.org/InStock"}, {"@type": "Offer", "name": "Standard", "price": "25000", "priceCurrency": "NGN", "url": "https://medinex.lovable.app/pricing", "description": "Everything in Basic plus pharmacy, laboratory, analytics and an AI assistant for clinical and administrative tasks.", "availability": "https://schema.org/InStock"}, {"@type": "Offer", "name": "Enterprise", "priceCurrency": "NGN", "url": "https://medinex.lovable.app/pricing", "description": "Custom deployment, integrations and migration for hospital groups.", "availability": "https://schema.org/InStock"}]}}
      />
      <Header />

      <PageHero
        index="05"
        eyebrow="Pricing"
        title={<>Pricing built for <span className="text-secondary">every facility.</span></>}
        description="From single clinics to multi-branch hospital groups, pick the plan that fits today and grow into the next without changing systems."
        meta={[
          { label: 'Setup', value: 'Free' },
          { label: 'Training', value: 'Included' },
          { label: 'Contract', value: 'Month to month' },
        ]}
      />

      {/* Plans */}
      <section className="py-16 sm:py-24">
        <div className="container-responsive">
          <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-3xl border p-8 transition-all hover:-translate-y-1 ${
                    plan.highlighted
                      ? 'border-secondary bg-primary text-primary-foreground shadow-2xl shadow-secondary/20 lg:scale-[1.03]'
                      : 'border-border bg-card'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-8 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-[10px] font-mono tracking-[0.2em] uppercase">
                      {plan.badge}
                    </span>
                  )}

                  <div className="flex items-center justify-between mb-8">
                    <span className={`font-mono text-[11px] tracking-[0.3em] uppercase ${plan.highlighted ? 'text-secondary' : 'text-secondary'}`}>
                      {plan.index} / {plan.name}
                    </span>
                    <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${plan.highlighted ? 'bg-secondary text-secondary-foreground' : 'bg-muted text-secondary'}`}>
                      <Icon className="h-5 w-5" />
                    </span>
                  </div>

                  <h2 className={`font-display text-2xl font-semibold ${plan.highlighted ? 'text-primary-foreground' : 'text-foreground'}`}>
                    {plan.name} Plan
                  </h2>
                  <p className={`mt-2 text-sm min-h-[2.5rem] ${plan.highlighted ? 'text-primary-foreground/65' : 'text-muted-foreground'}`}>
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className={`font-display text-5xl font-semibold tracking-tight ${plan.highlighted ? 'text-primary-foreground' : 'text-foreground'}`}>
                      {plan.price}
                    </span>
                    {plan.priceSuffix && (
                      <span className={`text-sm ${plan.highlighted ? 'text-primary-foreground/55' : 'text-muted-foreground'}`}>
                        {plan.priceSuffix}
                      </span>
                    )}
                  </div>

                  <a
                    href={plan.ctaHref}
                    target={plan.ctaHref.startsWith('http') ? '_blank' : undefined}
                    rel={plan.ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`group mt-7 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${
                      plan.highlighted
                        ? 'bg-secondary text-secondary-foreground hover:opacity-90'
                        : 'bg-primary text-primary-foreground hover:opacity-90'
                    }`}
                  >
                    {plan.cta}
                    <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
                  </a>

                  <div className={`my-7 h-px ${plan.highlighted ? 'bg-primary-foreground/15' : 'bg-border'}`} />

                  <ul className="space-y-3">
                    {plan.features.map((f) => (
                      <li key={f} className={`flex items-start gap-3 text-sm ${plan.highlighted ? 'text-primary-foreground/80' : 'text-foreground'}`}>
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Included free */}
      <section className="py-16 sm:py-20 bg-muted/40 border-y border-border">
        <div className="container-responsive">
          <SectionHeading
            index="06"
            eyebrow="Included free"
            title={<>Get live without <span className="text-secondary">surprise costs.</span></>}
            align="center"
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 max-w-3xl mx-auto">
            {['Free Facility Setup', 'Free Staff Training'].map((item) => (
              <div key={item} className="flex items-center gap-4 rounded-2xl border border-border bg-background p-6">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                  <Gift className="h-5 w-5" />
                </span>
                <span className="font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional services */}
      <section className="py-16 sm:py-24">
        <div className="container-responsive max-w-4xl">
          <SectionHeading
            index="07"
            eyebrow="Optional services"
            title={<>Tailor Medinex deeper into <span className="text-secondary">your operations.</span></>}
            align="center"
          />

          <div className="mt-12 overflow-hidden rounded-3xl border border-border bg-card">
            {[
              { service: 'Data Migration', price: 'Custom' },
              { service: 'Custom Integrations', price: 'Custom' },
              { service: 'Custom Module Development', price: 'Custom' },
            ].map((row, idx, arr) => (
              <div key={row.service} className={`flex items-center justify-between p-6 sm:p-7 ${idx < arr.length - 1 ? 'border-b border-border' : ''}`}>
                <div className="flex items-center gap-5">
                  <span className="font-mono text-[11px] tracking-[0.25em] uppercase text-muted-foreground/60">0{idx + 1}</span>
                  <span className="font-medium text-foreground">{row.service}</span>
                </div>
                <span className="text-sm font-semibold text-secondary">{row.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
              Need help choosing a plan?
            </h3>
            <p className="mt-2 text-muted-foreground">
              Talk to our team and we will recommend the best fit for your facility.
            </p>
            <Link to="/contact" className="group mt-6 inline-flex items-center gap-2 rounded-full bg-secondary text-secondary-foreground px-7 py-3.5 font-semibold hover:opacity-90 transition">
              Contact us
              <ArrowUpRight className="h-4 w-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
