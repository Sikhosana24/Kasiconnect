export default function WorkerDashboard() {
  return (
    <section className="section muted">
      <div className="container">
        <div className="section-head">
          <div>
            <h2>Worker Dashboard</h2>
            <p className="lead">Find nearby jobs, track your status, and build your reputation.</p>
          </div>
          <div className="skill-tags">
            <span>painting</span>
            <span>cleaning</span>
            <span>gardening</span>
            <span>carpentry</span>
          </div>
        </div>
        <div className="dashboard-grid">
          <div className="panel">
            <h3>Nearby job listings</h3>
            <div className="list-card">
              <div>
                <p className="card-title">Fence painting</p>
                <p className="card-meta">Umlazi • R350 • 2km away</p>
              </div>
              <button className="btn tiny" type="button">
                View
              </button>
            </div>
            <div className="list-card">
              <div>
                <p className="card-title">Laundry help</p>
                <p className="card-meta">Inanda • R150 • Today</p>
              </div>
              <button className="btn tiny" type="button">
                View
              </button>
            </div>
          </div>
          <div className="panel">
            <h3>Job status</h3>
            <div className="status-row">
              <span>Pending</span>
              <strong>3</strong>
            </div>
            <div className="status-row">
              <span>Accepted</span>
              <strong>1</strong>
            </div>
            <div className="status-row">
              <span>Completed</span>
              <strong>12</strong>
            </div>
          </div>
          <div className="panel">
            <h3>Ratings & history</h3>
            <p className="rating">4.8 ★</p>
            <p className="card-meta">Last 30 days · 6 jobs</p>
            <button className="btn ghost full" type="button">
              View work history
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
