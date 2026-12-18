export default function HomePage() {
  return (
    <main className="page-shell">
      <p className="eyebrow">Beauty, booked simply</p>
      <h1>Good days start with a good appointment.</h1>
      <p className="intro">
        Discover salons, explore services, and book a time that works for you.
      </p>
      <div className="actions">
        <a className="button button-primary" href="/discover">
          Find a salon
        </a>
        <a className="button button-secondary" href="/pricing">
          Manage your salon
        </a>
      </div>
    </main>
  );
}
