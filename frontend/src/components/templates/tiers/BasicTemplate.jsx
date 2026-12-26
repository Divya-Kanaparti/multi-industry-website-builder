import React from 'react';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { getThemeCssVars } from '../IndustryThemeEngine';

function BasicTemplate({ website, theme }) {
  const contact = website?.contact_details || {};
  const social = contact.social_links || {};
  const socialEntries = Object.entries(social).filter(([, url]) => url && url.trim());
  const services = Array.isArray(website?.services) ? website.services : [];
  const PrimaryIcon = theme.PrimaryIcon;

  return (
    <div className="site-root" style={getThemeCssVars(theme)}>
      {/* Header */}
      <nav className="site-nav">
        <div className="site-container site-nav-inner">
          <div className="site-brand">
            {website.logo_url ? (
              <img src={website.logo_url} alt={website.company_name} className="site-brand-logo" />
            ) : (
              <span
                className="site-brand-logo"
                style={{
                  background: theme.primary_color,
                  color: '#fff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <PrimaryIcon size={22} />
              </span>
            )}
            <span>{website.company_name}</span>
          </div>
          {contact.phone && (
            <a
              href={`tel:${contact.phone}`}
              className="btn btn-sm"
              style={{ background: theme.primary_color, color: '#fff' }}
            >
              <Phone size={14} /> Call Us
            </a>
          )}
        </div>
      </nav>

      {/* Hero */}
      <section className="site-hero">
        <div className="site-container">
          <span
            className="badge"
            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 14 }}
          >
            <PrimaryIcon size={14} /> {theme.hero_badge}
          </span>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', margin: '0 0 12px' }}>
            {website.company_name}
          </h1>
          <p style={{ fontSize: '1.15rem', opacity: 0.92, maxWidth: 680, margin: 0 }}>
            {website.tagline}
          </p>
        </div>
      </section>

      {/* About Company */}
      <section className="site-section">
        <div className="site-container">
          <h2 className="site-section-title">About Us</h2>
          <p style={{ color: '#334155', fontSize: '1.05rem', maxWidth: 820, margin: 0, whiteSpace: 'pre-line' }}>
            {website.about_company}
          </p>
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="site-section site-section-alt">
          <div className="site-container">
            <h2 className="site-section-title">Our Services</h2>
            <p className="site-section-subtitle">
              Dedicated solutions tailored to your needs.
            </p>
            <div className="site-grid-3">
              {services.map((srv, idx) => {
                const Icon = theme.icons[idx % theme.icons.length];
                return (
                  <div key={idx} className="site-card">
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 10,
                        background: theme.soft_color,
                        color: theme.primary_color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 14,
                      }}
                    >
                      <Icon size={20} />
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem' }}>{srv.title}</h3>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.94rem' }}>
                      {srv.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Contact Footer */}
      <footer className="site-footer">
        <div className="site-container">
          <h3 style={{ margin: '0 0 14px', fontSize: '1.35rem', color: '#fff' }}>
            Contact {website.company_name}
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: '0.95rem' }}>
            {contact.phone && (
              <a href={`tel:${contact.phone}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Phone size={16} /> {contact.phone}
              </a>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Mail size={16} /> {contact.email}
              </a>
            )}
            {contact.address && (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, opacity: 0.9 }}>
                <MapPin size={16} /> {contact.address}
              </span>
            )}
          </div>

          {socialEntries.length > 0 && (
            <div className="site-social-pills">
              {socialEntries.map(([network, url]) => (
                <a
                  key={network}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="site-social-pill"
                >
                  <Globe size={14} /> {network.charAt(0).toUpperCase() + network.slice(1)}
                </a>
              ))}
            </div>
          )}

          <p style={{ margin: '28px 0 0', fontSize: '0.82rem', opacity: 0.65 }}>
            © {new Date().getFullYear()} {website.company_name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default BasicTemplate;
