import React from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Globe,
  Award,
  Users,
  User,
  Star,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { getThemeCssVars } from '../IndustryThemeEngine';
import GoogleMapEmbed from '../../common/GoogleMapEmbed';

function PremiumTemplate({ website, theme }) {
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
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            {contact.email && (
              <a href={`mailto:${contact.email}`} className="btn btn-secondary btn-sm">
                <Mail size={14} /> Email
              </a>
            )}
            {contact.phone && (
              <a
                href={`tel:${contact.phone}`}
                className="btn btn-sm"
                style={{ background: theme.primary_color, color: '#fff' }}
              >
                <Phone size={14} /> Call Now
              </a>
            )}
          </div>
        </div>
      </nav>

      {/* Enhanced Split Hero with Glassmorphism */}
      <section className="site-hero site-hero-premium">
        <div className="site-container site-hero-grid animate-fade-up">
          <div>
            <span
              className="badge"
              style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 16 }}
            >
              <Sparkles size={14} /> {theme.hero_badge}
            </span>
            <h1 style={{ fontSize: 'clamp(2.25rem, 4.5vw, 3.5rem)', margin: '0 0 14px', lineHeight: 1.1 }}>
              {website.company_name}
            </h1>
            <p style={{ fontSize: '1.18rem', opacity: 0.94, margin: '0 0 24px', maxWidth: 600 }}>
              {website.tagline}
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              {contact.phone && (
                <a
                  href={`tel:${contact.phone}`}
                  className="btn btn-lg"
                  style={{ background: theme.accent_color, color: '#fff' }}
                >
                  <Phone size={17} /> Get in Touch
                </a>
              )}
              {contact.email && (
                <a
                  href={`mailto:${contact.email}`}
                  className="btn btn-lg"
                  style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
                >
                  <Mail size={17} /> Send Inquiry
                </a>
              )}
            </div>
          </div>

          <div className="site-hero-glass">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 18 }}>
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 12,
                  background: 'rgba(255,255,255,0.2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <PrimaryIcon size={24} />
              </div>
              <div>
                <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>Verified Excellence</div>
                <strong style={{ fontSize: '1.05rem' }}>{theme.display_name}</strong>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 14 }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800 }}>
                  {Number(website.total_projects || 0).toLocaleString()}+
                </div>
                <div style={{ fontSize: '0.82rem', opacity: 0.88 }}>{theme.projects_label}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.12)', borderRadius: 12, padding: 14 }}>
                <div style={{ fontSize: '1.65rem', fontWeight: 800 }}>
                  {Number(website.total_clients || 0).toLocaleString()}+
                </div>
                <div style={{ fontSize: '0.82rem', opacity: 0.88 }}>{theme.clients_label}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="site-section animate-fade-up">
        <div className="site-container">
          <h2 className="site-section-title">About {website.company_name}</h2>
          <p style={{ color: '#334155', fontSize: '1.08rem', maxWidth: 860, margin: 0, whiteSpace: 'pre-line' }}>
            {website.about_company}
          </p>
        </div>
      </section>

      {/* Services */}
      {services.length > 0 && (
        <section className="site-section site-section-alt">
          <div className="site-container">
            <h2 className="site-section-title">Our Signature Services</h2>
            <p className="site-section-subtitle">Precision, care, and reliability at every step.</p>
            <div className="site-grid-3">
              {services.map((srv, idx) => {
                const Icon = theme.icons[idx % theme.icons.length];
                return (
                  <div key={idx} className="site-card site-card-premium">
                    <div
                      style={{
                        width: 46,
                        height: 46,
                        borderRadius: 12,
                        background: theme.soft_color,
                        color: theme.primary_color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: 14,
                      }}
                    >
                      <Icon size={22} />
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.12rem' }}>{srv.title}</h3>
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

      {/* Stats */}
      <section className="site-section" style={{ paddingBottom: 24 }}>
        <div className="site-container">
          <div className="site-stats-row">
            <div className="site-stat-card site-card-premium">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#475569', fontWeight: 600 }}>
                <Award size={18} color={theme.primary_color} /> {theme.projects_label}
              </div>
              <div className="site-stat-value">
                {Number(website.total_projects || 0).toLocaleString()}+
              </div>
            </div>
            <div className="site-stat-card site-card-premium">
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

      {/* Portfolio */}
      {portfolio.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <h2 className="site-section-title">Featured Portfolio</h2>
            <p className="site-section-subtitle">Explore our landmark work and case studies.</p>
            <div className="site-grid-3">
              {portfolio.map((item, idx) => (
                <div
                  key={idx}
                  className="site-card site-card-premium"
                  style={{ padding: 0, overflow: 'hidden' }}
                >
                  {item.image_url && (
                    <img
                      src={item.image_url}
                      alt={item.title}
                      style={{ width: '100%', height: 190, objectFit: 'cover' }}
                    />
                  )}
                  <div style={{ padding: 22 }}>
                    <h3 style={{ margin: '0 0 8px', fontSize: '1.1rem' }}>{item.title}</h3>
                    {item.description && (
                      <p style={{ margin: '0 0 12px', color: '#475569', fontSize: '0.93rem' }}>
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
                        Explore Project <ExternalLink size={14} />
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
            <h2 className="site-section-title">Leadership &amp; Founder</h2>
            <div className="site-founder-box site-card-premium" style={{ marginTop: 20 }}>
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
                  Founder&apos;s Message
                </span>
                <p style={{ margin: 0, color: '#334155', fontSize: '1.05rem', whiteSpace: 'pre-line' }}>
                  {website.about_founder}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Gallery */}
      {gallery.length > 0 && (
        <section className="site-section">
          <div className="site-container">
            <h2 className="site-section-title">Gallery</h2>
            <p className="site-section-subtitle">Moments and spaces that define our standards.</p>
            <div className="site-gallery-grid">
              {gallery.map((url, idx) => (
                <img
                  key={idx}
                  src={url}
                  alt={`Gallery ${idx + 1}`}
                  className="site-gallery-img site-card-premium"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {reviews.length > 0 && (
        <section className="site-section site-section-alt">
          <div className="site-container">
            <h2 className="site-section-title">Client Testimonials</h2>
            <p className="site-section-subtitle">Trusted by the people we serve.</p>
            <div className="site-grid-3">
              {reviews.map((rev, idx) => (
                <div key={idx} className="site-card site-card-premium">
                  <div style={{ display: 'flex', gap: 3, marginBottom: 10 }}>
                    {Array.from({ length: rev.rating || 5 }).map((_, s) => (
                      <Star key={s} size={16} fill="#f59e0b" color="#f59e0b" />
                    ))}
                  </div>
                  <p style={{ margin: '0 0 14px', color: '#334155', fontSize: '0.95rem' }}>
                    &ldquo;{rev.comment}&rdquo;
                  </p>
                  <strong style={{ display: 'block', fontSize: '0.96rem' }}>{rev.client_name}</strong>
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

      {/* Google Map */}
      {(website.google_map_link || contact.address) && (
        <section className="site-section">
          <div className="site-container">
            <h2 className="site-section-title">Visit Us</h2>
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
          <h3 style={{ margin: '0 0 14px', fontSize: '1.4rem', color: '#fff' }}>
            {website.company_name}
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

export default PremiumTemplate;
