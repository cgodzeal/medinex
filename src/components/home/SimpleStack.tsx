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

        <ul className="mt-10 border-t border-border sm:mt-14">
          {layers.map((l) => (
            <li
              key={l.n}
              className="group grid grid-cols-[auto_1fr] items-baseline gap-x-5 gap-y-1 border-b border-border py-6 transition-colors hover:bg-muted/40 sm:grid-cols-[auto_minmax(0,18rem)_1fr] sm:gap-x-8 sm:px-2"
            >
              <span className="font-mono text-xs text-secondary">{l.n}</span>
              <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">{l.title}</h3>
              <p className="col-start-2 text-sm text-muted-foreground sm:col-start-3 sm:text-base">{l.copy}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default SimpleStack;
