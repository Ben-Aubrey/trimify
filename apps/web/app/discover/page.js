export const metadata = {
  title: 'Discover salons | Trimify',
  description: 'Find salon services and appointments with Trimify.',
};

export default function DiscoverPage() {
  return (
    <main className="content-shell">
      <a className="back-link" href="/">
        ← Back to Trimify
      </a>
      <p className="eyebrow">Salon discovery</p>
      <h1 className="page-title">Find your next favourite salon.</h1>
      <p className="intro">
        Search by service or area. Salon listings are being prepared for launch.
      </p>
      <form className="search-form" action="/discover" method="get">
        <label>
          Service or salon
          <input name="q" placeholder="e.g. braids, manicure" />
        </label>
        <label>
          Area
          <input name="location" placeholder="e.g. Osu, Accra" />
        </label>
        <button className="button button-primary" type="submit">
          Search salons
        </button>
      </form>
      <section className="empty-state" aria-live="polite">
        <h2>Salon listings are coming soon</h2>
        <p>
          We’ll show matching salons here once local businesses join Trimify.
        </p>
      </section>
    </main>
  );
}
