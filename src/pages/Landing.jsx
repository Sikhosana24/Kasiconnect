import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Built for township & peri-urban communities</p>
            <h1>Find trusted help for small jobs in your community</h1>
            <p className="lead">
              KasiConnect links homeowners with unemployed youth and certified local professionals.
              Simple, safe, and low-data — so opportunities move faster.
            </p>
            <div className="cta-group">
              <Link className="btn primary" to="/post-job">
                Post a Job
              </Link>
              <Link className="btn secondary" to="/dashboard">
                Find Work
              </Link>
            </div>
            <p className="note">Unemployed youth use KasiConnect for free.</p>
            <div className="trust-strip">
              <div>
                <p className="trust-title">Verified community profiles</p>
                <p className="trust-text">Phone + ID checks with local references.</p>
              </div>
              <div>
                <p className="trust-title">Ratings that matter</p>
                <p className="trust-text">Transparent feedback after every job.</p>
              </div>
            </div>
          </div>
          <div className="hero-card">
            <div className="card-top">
              <span className="badge">Nearby job</span>
              <p className="card-title">Fix leaking tap</p>
              <p className="card-meta">KwaMashu • R200 budget</p>
            </div>
            <div className="card-body">
              <p className="card-desc">
                Homeowner needs a quick fix. Tools available. Job starts this afternoon.
              </p>
              <div className="card-tags">
                <span>plumbing</span>
                <span>same-day</span>
                <span>verified home</span>
              </div>
            </div>
            <div className="card-footer">
              <div className="avatar">
                <span>NP</span>
              </div>
              <div>
                <p className="card-title">Nokuthula P.</p>
                <p className="card-meta">4.9 · 24 jobs completed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="How it works">
        <div className="container">
          <h2>How it works in 3 steps</h2>
          <div className="steps">
            <article className="step-card">
              <div className="icon-circle">1</div>
              <h3>Post or browse</h3>
              <p>Homeowners post a job in under 2 minutes. Youth and pros browse nearby work.</p>
            </article>
            <article className="step-card">
              <div className="icon-circle">2</div>
              <h3>Match safely</h3>
              <p>Profiles are verified. Contact is shared only after both sides agree.</p>
            </article>
            <article className="step-card">
              <div className="icon-circle">3</div>
              <h3>Complete & rate</h3>
              <p>Track check-in, finish, and rate the job to build trusted history.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section highlight">
        <div className="container highlight-grid">
          <div>
            <h2>Safety, verification & ratings</h2>
            <p className="lead">
              Every job is protected by simple, community-built safeguards. Trust grows with each
              completed task.
            </p>
            <ul className="feature-list">
              <li>Phone & ID verification for all workers</li>
              <li>Homeowner verification and address masking</li>
              <li>Check-in / check-out prompts on every job</li>
              <li>Community ratings and repeat-work badges</li>
            </ul>
          </div>
          <div className="chat-card">
            <div className="chat-header">
              <span>Messaging</span>
              <span className="chat-status">WhatsApp-style</span>
            </div>
            <div className="chat-body">
              <div className="bubble incoming">Hi! I can do the garden cleanup today.</div>
              <div className="bubble outgoing">Great. Can you arrive by 3pm?</div>
              <div className="bubble incoming">Yes. Check-in when I arrive.</div>
            </div>
            <div className="chat-footer">
              <span>Type a message</span>
              <button className="btn tiny" type="button">
                Send
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
