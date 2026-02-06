import { NavLink, Link } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  isActive ? "nav-link nav-link-active" : "nav-link";

export default function SiteLayout({ children }) {
  return (
    <div className="page">
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand">
            <span className="brand-mark">KC</span>
            <div>
              <p className="brand-name">KasiConnect</p>
              <p className="brand-tag">Community-first work platform</p>
            </div>
          </Link>
          <nav className="nav">
            <NavLink to="/" className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/post-job" className={navLinkClass}>
              Post a Job
            </NavLink>
            <NavLink to="/dashboard" className={navLinkClass}>
              Workers
            </NavLink>
            <NavLink to="/premium" className={navLinkClass}>
              Premium
            </NavLink>
            <NavLink to="/trust-safety" className={navLinkClass}>
              Trust & Safety
            </NavLink>
          </nav>
          <div className="header-cta">
            <Link className="btn ghost" to="/dashboard">
              Find Work
            </Link>
            <Link className="btn primary" to="/post-job">
              Post a Job
            </Link>
          </div>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <p className="brand-name">KasiConnect</p>
            <p className="brand-tag">Connecting neighbors. Creating opportunity.</p>
          </div>
          <div className="footer-links">
            <Link to="/post-job">Post a Job</Link>
            <Link to="/dashboard">Find Work</Link>
            <Link to="/trust-safety">Trust & Safety</Link>
          </div>
          <div className="footer-note">
            <p>Low-data design · Works on 3G and Wi-Fi</p>
            <p>Support: 0800-KASI</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
