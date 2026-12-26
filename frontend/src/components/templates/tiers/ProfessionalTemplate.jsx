import React from 'react';
import { Phone, Mail, MapPin, Globe, Award, Users, User, Star, ExternalLink } from 'lucide-react';
import { getThemeCssVars } from '../IndustryThemeEngine';
import GoogleMapEmbed from '../../common/GoogleMapEmbed';

function ProfessionalTemplate({ website, theme }) {
  const contact = website?.contact_details || {};
  const social = contact.social_links || {};
  const socialEntries = Object.entries(social).filter(([, url]) => url && url.trim());
  const services = Array.isArray(website?.services) ? website.services : [];
  const portfolio = Array.isArray(website?.portfolio) ? website.portfolio : [];
  const gallery = Array.isArray(website?.gallery_urls) ? website.gallery_urls.filter(Boolean) : [];
  const reviews = Array.isArray(website?.reviews) ? website.reviews : [];
  const PrimaryIcon = theme.PrimaryIcon;

  return (
    <div className="site-root" style={getThemeCssVars(theme)}>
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
              <Phone size={14} /> {contact.phone}
            </a>
          )}
        </div>
      </nav>

      <section className="site-hero">
        <div className="site-container">
          <span
            className="badge"
            style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 14 }}
          >
            <PrimaryIcon size={14} /> {theme.hero_badge}
          </span>
          <h1 style={{ fontSize: 'clamp(2.1rem, 4.2vw, 3.2rem)', margin: '0 0 12px' }}>
            {website.company_name}
          </h1>
          <p style={{ fontSize: '1.15rem', opacity: 0.92, maxWidth: 680, margin: 0 }}>
            {website.tagline}
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="site-section" style={{ paddingBottom: 20 }}>
        <div className="site-container">
          <div className="site-stats-row">
            <div className="site-stat-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#475569', fontWeight: 600 }}>
                <Award size={18} color={theme.primary_color} /> {theme.projects_label}
              </div>
              <div className="site-stat-value">
                {Number(website.total_projects || 0).toLocaleString()}+
              </div>
            </div>
            <div className="site-stat-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#475569', fontWeight: 600 }}>
                <Users size={18} color={theme.accent_color} /> {theme.clients_label}
              </div>
              <div className="site-stat-value">
                {Number(website.total_clients || 0).toLocaleString()}+
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="site-section">
        <div className="site-container">
          <h2 className="site-section-title">About {website.company_name}</h2>
          <p style={{ color: '#334155', fontSize: '1.05rem', maxWidth: 840, margin: 0, whiteSpace: 'pre-line' }}>
            {website.about_company}
          </p>
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="site-section site-section-alt">
          <div className="site-container">
            <h2 className="site-section-title">Our Services</h2>
            <p className="site-section-subtitle">Comprehensive capabilities crafted for excellence.</p>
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

      {/* Portfolio Showcase */}
      {portfolio.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <h2 className="site-section-title">Featured Projects &amp; Portfolio</h2>
            <p className="site-section-subtitle">Recent milestones and initiatives.</p>
            <div className="site-grid-3">
              {portfolio.map((item, idx) => (
                <div key={idx} className="site-card" style={{ padding: 0, overflow: 'hidden' }}>
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      style={{ width: '100%', height: 180, objectFit: 'cover' }}
                    />
                  )}
                  <div style={{ padding: 20 }}>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.08rem' }}>{item.title}</h3>
                    {item.description && (
                      <p style={{ margin: '0 0 12px', color: '#475569', fontSize: '0.92rem' }}>
                        {item.description}
                      </p>
                    )}
                    {item.project_link && (
                      <a
                        href={item.project_link}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          color: theme.primary_color,
                          fontWeight: 600,
                          fontSize: '0.88rem',
                        }}
                      >
                        View Details <ExternalLink size={14} />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Founder */}
      {(website.founder_photo_url || website.about_founder) && (
        <section className="site-section site-section-alt">
          <div className="site-container">
            <h2 className="site-section-title">Meet Our Founder</h2>
            <div className="site-founder-box" style={{ marginTop: 20 }}>
              {website.founder_photo_url ? (
                <img src={website.founder_photo_url} alt="Founder" className="site-founder-photo" />
              ) : (
                <div
                  className="site-founder-photo"
                  style={{
                    background: theme.soft_color,
                    color: theme.primary_color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <User size={56} />
                </div>
              )}
              <div>
                <span className="badge" style={{ background: theme.soft_color, color: theme.primary_color, marginBottom: 10 }}>
                  Leadership &amp; Vision
                </span>
                <p style={{ margin: 0, color: '#334155', fontSize: '1.02rem', whiteSpace: 'pre-line' }}>
                  {website.about_founder}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Image Gallery */}
      {gallery.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <h2 className="site-section-title">Photo Gallery</h2>
            <p className="site-section-subtitle">A closer look at our facilities and work.</p>
            <div className="site-gallery-grid">
              {gallery.map((url, idx) => (
                <img key={idx} src={url} alt={`Gallery ${idx + 1}`} className="site-gallery-img" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Client Reviews */}
      {reviews.length > 0 && (
        <section className="site-section site-section-alt">
          <div className="site-container">
            <h2 className="site-section-title">Client Testimonials</h2>
            <p className="site-section-subtitle">What our clients say about working with us.</p>
            <div className="site-grid-3">
              {reviews.map((rev, idx) => (
                <div key={idx} className="site-card">
                  <div style={{ display: 'flex', gap: 3, marginBottom: 10 }}>
                    {Array.from({ length: rev.rating || 5 }).map((_, s) => (
                      <Star key={s} size={16} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <p style={{ margin: '0 0 14px', color: '#334155', fontSize: '0.94rem' }}>
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <strong style={{ display: 'block', fontSize: '0.95rem' }}>{rev.client_name}</strong>
                  {rev.role_or_company && (
                    <span style={{ fontSize: '0.82rem', color: '#64748b' }}>
                      {rev.role_or_company}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Map */}
      {(website.google_map_link || contact.address) && (
        <section className="site-section">
          <div className="site-container">
            <h2 className="site-section-title">Location &amp; Directions</h2>
            <p className="site-section-subtitle">{contact.address}</p>
            <GoogleMapEmbed
              mapLinkOrAddress={website.google_map_link || contact.address}
              title={`${website.company_name} Location`}
            />
          </div>
        </section>
      )}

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

export default ProfessionalTemplate;
