import { ArrowUpRight, Laptop, Printer, ShieldCheck, Tablet, Tv } from 'lucide-react';
import { getWhatsAppLink } from '@/lib/contact-links';
import { DEVICE_FINANCING_DOWN_PAYMENT_PERCENT } from '@/lib/device-financing';

const devices = [
  { icon: Laptop, name: 'Laptops', use: 'For reception, consultation, records and billing.' },
  { icon: Tablet, name: 'Tablets', use: 'For patient intake, ward rounds and mobile workflows.' },
  { icon: Printer, name: 'Printers', use: 'For prescriptions, reports, labels and receipts.' },
  { icon: Tv, name: 'TVs', use: 'For waiting-room queues and health information.' },
];

const DeviceFinancing = () => {
  const message = 'Hello Medinex, I would like details about device financing for my healthcare facility.';

  return (
    <section id="device-financing" className="scroll-mt-24 bg-background py-16 sm:py-24">
      <div className="container-responsive">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase text-primary">Medinex Device Financing</p>
            <h2 className="font-display mt-4 text-3xl font-semibold leading-tight text-foreground sm:text-4xl">
              Get the devices your facility needs, with a plan that starts at 30% down.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              Equip your team with essential digital devices and pay the remaining balance through monthly repayments.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border border-border bg-secondary/35 p-4">
                <p className="font-display text-2xl font-semibold text-primary">{DEVICE_FINANCING_DOWN_PAYMENT_PERCENT}%</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Down payment to get started</p>
              </div>
              <div className="rounded-lg border border-border bg-secondary/35 p-4">
                <p className="font-display text-lg font-semibold text-foreground">Monthly plans</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Repay the remaining balance over time</p>
              </div>
            </div>

            <div className="mt-5 flex gap-3 border-l-2 border-primary pl-4">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Ask about device insurance and replacement options available with your plan.
              </p>
            </div>
            <a
              href={getWhatsAppLink(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Ask about device financing <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {devices.map(({ icon: Icon, name, use }) => (
              <article key={name} className="flex min-h-36 flex-col justify-between rounded-lg border border-border bg-card p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="mt-6">
                  <h3 className="font-display text-lg font-semibold text-foreground">{name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{use}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DeviceFinancing;