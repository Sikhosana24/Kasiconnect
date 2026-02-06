export default function Premium() {
  return (
    <section className="section">
      <div className="container premium-grid">
        <div>
          <h2>Premium Professionals</h2>
          <p className="lead">
            For certified pros who want priority job suggestions and a verified badge.
          </p>
          <ul className="feature-list">
            <li>Priority job suggestions based on your skills</li>
            <li>Early access to higher budget jobs</li>
            <li>Verified badge for trust and visibility</li>
          </ul>
        </div>
        <div className="price-card">
          <p className="badge">Monthly subscription</p>
          <h3>R79 / month</h3>
          <p className="card-meta">Cancel anytime. Youth basic accounts stay free.</p>
          <button className="btn primary full" type="button">
            Go Premium
          </button>
        </div>
      </div>
    </section>
  );
}
