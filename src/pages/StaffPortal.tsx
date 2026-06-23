import { useState } from 'react';
import { ArrowUpRight, Lock, ShieldCheck, Mail } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { PageHero } from '@/components/ui/page-shell';

const STAFF_PORTAL_URL = 'https://29.qservers.net:2096/';

const StaffPortal = () => {
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setIsRedirecting(true);
    window.open(STAFF_PORTAL_URL, '_blank', 'noopener,noreferrer');
    setTimeout(() => setIsRedirecting(false), 1500);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />

      <PageHero
        index="07"
        eyebrow="Staff Portal"
        title={
          <>
            Secure access for the <span className="text-secondary">Medinex</span> team.
          </>
        }
        description="Authorized staff sign in here to access internal mail and operational tools. You will be redirected to our secure workspace."
        meta={[
          { label: 'Access', value: 'Staff only' },
          { label: 'Channel', value: 'Encrypted (TLS)' },
          { label: 'Support', value: 'it@medinex.ng' },
        ]}
      />

      <section className="container-responsive py-16 sm:py-24 flex-1">
        <div className="grid grid-cols-12 gap-8 items-start">
          <div className="col-span-12 lg:col-span-7">
            <div className="relative rounded-2xl border border-border bg-card p-8 sm:p-10 shadow-sm overflow-hidden">
              <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />

              <div className="flex items-center gap-3 mb-6">
                <div className="h-10 w-10 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Lock className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                    Workspace
                  </p>
                  <p className="text-sm font-semibold text-foreground">Medinex Mail · cPanel Webmail</p>
                </div>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-foreground leading-tight">
                Sign in to the staff portal
              </h2>
              <p className="mt-3 text-muted-foreground">
                Continue to our secure provider to enter your staff credentials. Medinex does not collect your password on this page.
              </p>

              <form onSubmit={handleContinue} className="mt-8 space-y-5">
                <div>
                  <label className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground">
                    Destination
                  </label>
                  <div className="mt-2 flex items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-3">
                    <span className="text-sm text-foreground truncate font-mono">{STAFF_PORTAL_URL}</span>
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-[0.2em] text-secondary">
                      <ShieldCheck className="h-3.5 w-3.5" /> TLS
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isRedirecting}
                  className="group w-full inline-flex items-center justify-center gap-2 bg-secondary text-secondary-foreground rounded-lg px-6 py-3.5 font-medium hover:opacity-90 transition-all disabled:opacity-60"
                >
                  {isRedirecting ? 'Opening secure portal…' : 'Continue to Staff Login'}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <p className="text-xs text-muted-foreground text-center">
                  The portal opens in a new tab. If it does not appear, allow pop-ups for this site.
                </p>
              </form>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 space-y-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Encrypted by default',
                body: 'All staff sessions are protected by TLS and require valid Medinex credentials.',
              },
              {
                icon: Mail,
                title: 'Mail & operations',
                body: 'Access company webmail, internal notices and operational dashboards.',
              },
              {
                icon: Lock,
                title: 'Trouble signing in?',
                body: 'Contact IT at it@medinex.ng to reset access or verify your account.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-card/60 p-5 flex gap-4"
              >
                <div className="h-9 w-9 shrink-0 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <item.icon className="h-4.5 w-4.5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">{item.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default StaffPortal;
