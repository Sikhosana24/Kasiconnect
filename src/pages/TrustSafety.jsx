export default function TrustSafety() {
  return (
    <section className="section highlight">
      <div className="container trust-grid">
        <div>
          <h2>Trust & Safety</h2>
          <p className="lead">
            KasiConnect is built on real-world checks, community feedback, and clear rules.
          </p>
        </div>
        <div className="trust-cards">
          <article className="trust-card">
            <h3>Phone & ID verification</h3>
            <p>Every worker confirms a phone number and ID before accepting jobs.</p>
          </article>
          <article className="trust-card">
            <h3>Job check-in / check-out</h3>
            <p>Both sides confirm arrival and completion to protect time and payment.</p>
          </article>
          <article className="trust-card">
            <h3>Community ratings</h3>
            <p>Transparent reviews build reputation and reward great work.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
