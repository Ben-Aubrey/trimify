export const metadata = {
  title: 'Plans and pricing | Trimify',
  description: 'Explore Trimify plans for salons.',
};

const plans = [
  { name: 'Starter', monthly: '49', annual: '490' },
  { name: 'Professional', monthly: '99', annual: '990' },
  { name: 'Business', monthly: '199', annual: '1,990' },
];

export default function PricingPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">
        ← Back to Trimify
      </a>
      <p className="eyebrow">For salon teams</p>
      <h1 className="page-title">Plans for your salon.</h1>
      <p className="intro">
        Choose monthly or annual billing. Plan features and limits will be
        confirmed before subscriptions open.
      </p>
      <div className="plan-grid">
        {plans.map((plan) => (
          <article className="plan-card" key={plan.name}>
            <h2>{plan.name}</h2>
            <p className="plan-price">
              GHS {plan.monthly} <span>/ month</span>
            </p>
            <p className="plan-annual">GHS {plan.annual} billed annually</p>
          </article>
        ))}
      </div>
      <p className="plan-note">
        Need help choosing? Start with the plan details above and check back as
        Trimify gets ready to launch.
      </p>
    </main>
  );
}
