import { Link } from 'react-router-dom';
import { Layers, Mail, Globe, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { INDUSTRIES } from '../data/industries';

export default function Footer() {
  const { isAuthenticated } = useAuth();

  return (
    <footer
      style={{
        background: '#0f172a',
        color: '#e2e8f0',
        borderTop: '1px solid #1e293b',
        padding: '48px 0 28px',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 32,
            marginBottom: 36,
          }}
        >
          {/* Brand Column */}
          <div>
            <Link
              to="/"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                fontFamily: 'var(--font-display)',
                fontWeight: 800,
                fontSize: '1.15rem',
                color: '#ffffff',
                marginBottom: 12,
              }}
            >
              <span className="brand-icon" style={{ width: 32, height: 32 }}>
                <Layers size={17} />
              </span>
              <span>SiteForge</span>
            </Link>
            <p style={{ margin: 0, fontSize: '0.88rem', color: '#94a3b8', lineHeight: 1.6 }}>
              Multi-industry website builder platform. Create, customize, and publish your
              business website with a custom live URL in minutes.
            </p>
          </div>

          {/* Platform Links */}
          <div>
            <h4 style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#ffffff', fontWeight: 700 }}>
              Platform
            </h4>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
                fontSize: '0.88rem',
                color: '#94a3b8',
              }}
            >
              <li>
                <Link to="/">Home</Link>
              </li>
              {isAuthenticated ? (
                <>
                  <li>
                    <Link to="/dashboard">Client Dashboard</Link>
                  </li>
                  <li>
                    <Link to="/websites/new">Create Website</Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link to="/login">Client Login</Link>
                  </li>
                  <li>
                    <Link to="/register">Create Account</Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* Supported Industries */}
          <div>
            <h4 style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#ffffff', fontWeight: 700 }}>
              Supported Industries
            </h4>
            <ul
              style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: 9,
                fontSize: '0.88rem',
                color: '#94a3b8',
              }}
            >
              {INDUSTRIES.map((ind) => (
                <li key={ind.key}>{ind.label}</li>
              ))}
            </ul>
          </div>

          {/* Support & Security */}
          <div>
            <h4 style={{ margin: '0 0 14px', fontSize: '0.9rem', color: '#ffffff', fontWeight: 700 }}>
              Platform Highlights
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.86rem', color: '#94a3b8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={15} color="#60a5fa" />
                <span>Custom /site/:slug Live URLs</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <ShieldCheck size={15} color="#34d399" />
                <span>OTP-Verified Password Recovery</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={15} color="#f59e0b" />
                <span>support@siteforge.in</span>
              </div>
            </div>
          </div>
        </div>

        <div
          style={{
            borderTop: '1px solid #1e293b',
            paddingTop: 20,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
            fontSize: '0.82rem',
            color: '#64748b',
          }}
        >
          <span>© {new Date().getFullYear()} SiteForge. All rights reserved.</span>
          <span>Multi-Industry Website Builder Platform</span>
        </div>
      </div>
    </footer>
  );
}
