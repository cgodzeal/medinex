const layers = [
  { n: '01', title: 'Trusted health data', copy: 'One source of truth for every clinical event.' },
  { n: '02', title: 'Secure digital identity', copy: 'Verified, portable identity for patients and clinicians.' },
  { n: '03', title: 'Interoperability', copy: 'Records, referrals and results move between providers.' },
  { n: '04', title: 'Healthcare payments', copy: 'Billing, claims and out-of-pocket settled in one flow.' },
  { n: '05', title: 'Lifelong patient access', copy: 'Patients keep their history. Readable, shareable, theirs.' },
];

const SimpleStack = () => {
  return (
    <section className="bg-background py-16 sm:py-24">
      <div className="container-responsive">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-secondary">What we build</p>
          <h2 className="font-display mt-5 text-3xl font-semibold leading-[1.08] tracking-tight text-foreground sm:text-4xl">
            Everyone is building healthcare products. We build the layer underneath them.
          </h2>
        </div>

        <div className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {layers.map((l, i) => (
            <article
              key={l.n}
              className={`group relative overflow-hidden rounded-3xl border border-border bg-card p-7 transition-all hover:-translate-y-1 hover:border-secondary/40 hover:shadow-xl sm:p-8 ${
                i === 0 ? 'sm:col-span-2 lg:col-span-1 lg:row-span-2 lg:flex lg:flex-col lg:justify-between' : ''
              }`}
            >
              <span className="pointer-events-none absolute -right-8 -top-10 font-display text-[7rem] font-semibold leading-none text-secondary/[0.07] transition-colors group-hover:text-secondary/[0.13]">
                {l.n}
              </span>
              <div className="relative">
                <span className="font-mono text-xs text-secondary">{l.n}</span>
                <h3 className="font-display mt-4 text-xl font-semibold text-foreground">{l.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{l.copy}</p>
              </div>
              <div className="relative mt-6 h-px w-full bg-border">
                <div className="h-px w-0 bg-secondary transition-all duration-500 group-hover:w-full" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleStack;
