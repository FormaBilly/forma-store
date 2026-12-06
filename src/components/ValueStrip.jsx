import { CreditCard, PackageCheck, RefreshCw, Truck } from 'lucide-react';

const BENEFITS = [
  {
    icon: Truck,
    title: 'Enjoy two-day delivery or easy pickup.',
    description:
      'In-stock hardware ships free from our regional studio hubs with real-time tracking.',
  },
  {
    icon: CreditCard,
    title: 'Pay in full or over 12 months at 0% APR.',
    description:
      'Transparent monthly installments shown on every configuration with zero hidden fees.',
  },
  {
    icon: RefreshCw,
    title: 'Trade in your current device for instant credit.',
    description:
      'Keep materials circulating and apply trade-in value straight toward your next upgrade.',
  },
  {
    icon: PackageCheck,
    title: '14-day studio trial and simple returns.',
    description:
      'Test your setup at your desk. Send it back free of charge if it is not the right fit.',
  },
];

export function ValueStrip() {
  return (
    <section className="values-section" aria-label="Store benefits">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <strong>The Forma difference.</strong> Even more reasons to shop with us.
          </h2>
        </div>

        <div className="values-grid">
          {BENEFITS.map(({ icon: Icon, title, description }) => (
            <article key={title} className="value-card">
              <Icon size={26} className="value-icon" strokeWidth={1.75} />
              <h3>{title}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
