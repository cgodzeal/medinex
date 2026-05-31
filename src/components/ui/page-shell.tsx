import { ReactNode } from 'react';

type PageHeroProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  meta?: { label: string; value: string }[];
  children?: ReactNode;
};

/**
 * Editorial page hero used across all interior pages.
 * - Numbered index (e.g. "01 / About")
 * - Large display headline
 * - Optional meta strip (small caps key/value pairs)
 */
export const PageHero = ({ index, eyebrow, title, description, meta, children }: PageHeroProps) => {
  return (
    <section className="relative overflow-hidden border-b border-border">
      <div className="absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-[420px] w-[420px] rounded-full bg-secondary/15 blur-[140px]" />
        <div className="absolute top-20 right-0 h-[360px] w-[360px] rounded-full bg-accent/10 blur-[120px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(to right, hsl(var(--foreground)) 1px, transparent 1px), linear-gradient(to bottom, hsl(var(--foreground)) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
          }}
        />
      </div>

      <div className="container-responsive pt-20 pb-16 sm:pt-28 sm:pb-24">
        <div className="grid grid-cols-12 gap-6 items-end">
          <div className="col-span-12 lg:col-span-9">
            <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-6">
              {index} &nbsp;/&nbsp; {eyebrow}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-foreground leading-[1.02] tracking-tight">
              {title}
            </h1>
            {description && (
              <p className="mt-6 max-w-2xl text-lg sm:text-xl text-muted-foreground leading-relaxed">
                {description}
              </p>
            )}
          </div>
          <div className="col-span-12 lg:col-span-3">
            <div className="h-px w-full bg-border lg:hidden my-6" />
            {meta && (
              <ul className="space-y-3 lg:border-l lg:border-border lg:pl-6">
                {meta.map((m) => (
                  <li key={m.label}>
                    <p className="font-mono text-[10px] tracking-[0.25em] uppercase text-muted-foreground/70">
                      {m.label}
                    </p>
                    <p className="text-sm font-medium text-foreground mt-0.5">{m.value}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        {children}
      </div>
    </section>
  );
};

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
};

export const SectionHeading = ({ index, eyebrow, title, description, align = 'left' }: SectionHeadingProps) => (
  <div className={align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-2xl'}>
    <p className="font-mono text-[11px] tracking-[0.3em] uppercase text-secondary mb-4">
      {index} &nbsp;/&nbsp; {eyebrow}
    </p>
    <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-semibold text-foreground leading-[1.05] tracking-tight">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">{description}</p>
    )}
  </div>
);
