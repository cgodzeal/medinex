import { Check, Sparkles, Zap, Building2, Gift } from 'lucide-react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const basicFeatures = [
  'Inventory Management',
  'Staff Management',
  'Laboratory Management',
  'Pharmacy Management',
  'Laboratory Network',
  'Pharmacy Network',
  'Hospital Network',
  'Financial Management',
  'Referral System',
  'Wallet',
  'Messaging',
];

const standardFeatures = [
  'Everything in Basic Plan',
  'Multi Branch / Multi Facility Support',
  'Department Specific Access & Permissions',
  'Role Based Access Control',
  'Advanced Financial Management',
  'Hospital Specific Alerts & Notifications',
  'Insurance & HMO Workflow Support',
  'Custom Reports',
  'Management Dashboard & KPIs',
  'Audit Logs & User Activity Tracking',
  'AI Assistant for Clinical & Administrative Tasks',
  'Priority Support',
];

const enterpriseFeatures = [
  'Everything in Standard Plan',
  'App White Labelling with Hospital Name, Logo & Colors',
  'Custom Login Screen & Branded Interface',
  'Hospital Branded Reports, Receipts & Invoices',
  'Geo Fencing Access Restriction',
  'Approved Device Access Restriction',
  'Hospital Network / IP Restriction',
  'Central Admin Dashboard for Hospital Groups',
  'Custom Workflows & Approval Processes',
  'Advanced Custom Role Management',
  'Custom Dashboards & KPIs',
  'Hospital Specific Reporting System',
  'Local Language Support (English, Pidgin, Yoruba, Hausa, Igbo)',
  'Custom Patient Portal',
  'Custom Billing Rules & Pricing Structures',
  'Insurance & HMO Workflow Customization',
  'Integration with Laboratory Machines & Devices',
  'Integration with Accounting & Payment Systems',
  'Custom Backup & Recovery Policies',
  'Dedicated Enterprise Support & SLA',
  'Priority Feature Requests',
  'Custom Modules Development',
  'Custom Domain Support',
  'Full Data Ownership & Export Controls',
];

type Plan = {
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
  {
    name: 'Basic',
    tagline: 'Essentials to digitise your facility operations.',
    price: '₦10,000',
    priceSuffix: '/ month',
    features: basicFeatures,
    cta: 'Get Started',
    ctaHref: 'https://hospitalrecords.lovable.app/auth',
    icon: Sparkles,
  },
  {
    name: 'Standard',
    tagline: 'For growing clinics, labs, pharmacies, and hospitals.',
    price: '₦25,000',
    priceSuffix: '/ month',
    features: standardFeatures,
    cta: 'Get Started',
    ctaHref: 'https://hospitalrecords.lovable.app/auth',
    icon: Zap,
    highlighted: true,
    badge: 'Most Popular',
  },
  {
    name: 'Enterprise',
    tagline: 'For hospital groups, HMOs, and large organisations.',
    price: 'Custom',
    features: enterpriseFeatures,
    cta: 'Contact Sales',
    ctaHref: '/contact',
    icon: Building2,
  },
];

const Pricing = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10">
          <div className="absolute -top-32 -left-24 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
          <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />
        </div>
        <div className="container-responsive py-16 sm:py-24 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-muted text-xs font-medium text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-secondary" />
            Transparent pricing, no onboarding fees
          </span>
          <h1 className="mt-6 text-responsive-3xl font-bold text-foreground">
            Pricing built for every facility
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground">
            From single clinics to multi-branch hospital groups, choose the plan
            that fits today and grow into the next without changing systems.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section className="py-12 sm:py-20">
        <div className="container-responsive">
          <div className="grid gap-6 lg:gap-8 md:grid-cols-2 lg:grid-cols-3 items-stretch">
            {plans.map((plan) => {
              const Icon = plan.icon;
              return (
                <div
                  key={plan.name}
                  className={`relative flex flex-col rounded-2xl border p-6 sm:p-8 transition-all hover:-translate-y-1 ${
                    plan.highlighted
                      ? 'border-secondary bg-gradient-to-b from-secondary/10 to-card shadow-xl shadow-secondary/10 lg:scale-105'
                      : 'border-border bg-card shadow-sm'
                  }`}
                >
                  {plan.badge && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-semibold whitespace-nowrap">
                      {plan.badge}
                    </span>
                  )}

                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                        plan.highlighted
                          ? 'bg-secondary text-secondary-foreground'
                          : 'bg-muted text-secondary'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <h2 className="text-xl font-semibold text-foreground">
                      {plan.name} Plan
                    </h2>
                  </div>

                  <p className="mt-3 text-sm text-muted-foreground min-h-[2.5rem]">
                    {plan.tagline}
                  </p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="text-4xl sm:text-5xl font-bold text-foreground">
                      {plan.price}
                    </span>
                    {plan.priceSuffix && (
                      <span className="text-sm text-muted-foreground">
                        {plan.priceSuffix}
                      </span>
                    )}
                  </div>

                  <a
                    href={plan.ctaHref}
                    target={plan.ctaHref.startsWith('http') ? '_blank' : undefined}
                    rel={plan.ctaHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className={`mt-6 inline-flex items-center justify-center rounded-lg px-5 py-3 text-sm font-medium transition-all ${
                      plan.highlighted
                        ? 'bg-secondary text-secondary-foreground hover:opacity-90'
                        : 'bg-primary text-primary-foreground hover:opacity-90'
                    }`}
                  >
                    {plan.cta}
                  </a>

                  <div className="my-6 h-px bg-border" />

                  <ul className="space-y-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-foreground">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            plan.highlighted ? 'text-secondary' : 'text-secondary'
                          }`}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Included Free */}
      <section className="py-12 sm:py-16 bg-muted/40 border-y border-border">
        <div className="container-responsive">
          <div className="text-center mb-10">
            <h2 className="text-responsive-2xl font-bold text-foreground">
              Included free with every plan
            </h2>
            <p className="mt-2 text-muted-foreground">
              We get you live without surprise costs.
            </p>
          </div>
          <div className="grid gap-4 sm:gap-6 sm:grid-cols-2 max-w-3xl mx-auto">
            {['Free Facility Setup', 'Free Staff Training'].map((item) => (
              <div
                key={item}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-5"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <Gift className="h-5 w-5" />
                </span>
                <span className="font-medium text-foreground">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Optional Services */}
      <section className="py-12 sm:py-20">
        <div className="container-responsive max-w-4xl">
          <div className="text-center mb-10">
            <h2 className="text-responsive-2xl font-bold text-foreground">
              Optional services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Tailor Medinex deeper into your operations.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-card">
            {[
              { service: 'Data Migration', price: 'Custom' },
              { service: 'Custom Integrations', price: 'Custom' },
              { service: 'Custom Module Development', price: 'Custom' },
            ].map((row, idx, arr) => (
              <div
                key={row.service}
                className={`flex items-center justify-between p-5 sm:p-6 ${
                  idx < arr.length - 1 ? 'border-b border-border' : ''
                }`}
              >
                <span className="font-medium text-foreground">{row.service}</span>
                <span className="text-sm font-semibold text-secondary">{row.price}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <h3 className="text-xl sm:text-2xl font-semibold text-foreground">
              Need help choosing a plan?
            </h3>
            <p className="mt-2 text-muted-foreground">
              Talk to our team and we will recommend the best fit for your facility.
            </p>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center justify-center rounded-lg bg-secondary text-secondary-foreground px-6 py-3 font-medium hover:opacity-90 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Pricing;
