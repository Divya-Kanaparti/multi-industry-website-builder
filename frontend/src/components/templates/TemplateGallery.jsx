import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Eye, Check, Minus, Sparkles, AlertCircle, FileEdit } from 'lucide-react';
import { websiteService } from '../../services/websiteService';
import {
  FIXED_TEMPLATES,
  ALL_CAPABILITIES,
  getIndustryThemeConfig,
  getThemeCssVars,
} from './IndustryThemeEngine';
import TemplatePreviewModal from './TemplatePreviewModal';
import CheckoutModal from '../checkout/CheckoutModal';

function TemplateGallery() {
  const { websiteId: routeWebsiteId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const requestedWebsiteId = routeWebsiteId || searchParams.get('id');

  const [website, setWebsite] = useState(null);
  const [templates, setTemplates] = useState(FIXED_TEMPLATES);
  const [apiTheme, setApiTheme] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [previewTemplate, setPreviewTemplate] = useState(null);
  const [checkoutTemplate, setCheckoutTemplate] = useState(null);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      try {
        const list = await websiteService.getMyWebsites();
        const websites = Array.isArray(list) ? list : [];
        const target = requestedWebsiteId
          ? websites.find((w) => String(w.id) === String(requestedWebsiteId))
          : websites[0];

        if (!active) return;

        if (!target) {
          setWebsite(null);
          setLoading(false);
          return;
        }

        setWebsite(target);

        try {
          const themeRes = await websiteService.getThemeByIndustry(target.industry);
          if (active && themeRes) {
            if (themeRes.industry_theme) setApiTheme(themeRes.industry_theme);
            if (Array.isArray(themeRes.templates) && themeRes.templates.length === 4) {
              setTemplates(themeRes.templates);
            }
          }
        } catch {
          // Fallback cleanly to local IndustryThemeEngine + FIXED_TEMPLATES
        }
      } catch (err) {
        if (active) {
          setError(err.response?.data?.detail || 'Failed to load templates.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadData();
    return () => {
      active = false;
    };
  }, [requestedWebsiteId]);

  if (loading) {
    return (
      <div className="center-screen">
        <div className="spinner" />
        <p style={{ color: 'var(--text-muted)', margin: 0 }}>Loading industry-themed templates...</p>
      </div>
    );
  }

  if (!website) {
    return (
      <div className="templates-page">
        <div className="container-narrow">
          <div className="card">
            <div className="card-body" style={{ textAlign: 'center', padding: '52px 24px' }}>
              <h2 style={{ margin: '0 0 8px' }}>Complete Your Business Details First</h2>
              <p style={{ color: 'var(--text-muted)', margin: '0 auto 22px', maxWidth: 460 }}>
                Before previewing the 4 industry-matched templates, please save your business
                profile in the builder form.
              </p>
              <Link to="/builder" className="btn btn-primary btn-lg">
                <FileEdit size={18} /> Open Business Details Form
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const theme = getIndustryThemeConfig(website.industry, apiTheme);
  const PrimaryIcon = theme.PrimaryIcon;

  return (
    <div className="templates-page" style={getThemeCssVars(theme)}>
      <div className="container">
        <div className="page-header">
          <div>
            <span
              className="badge"
              style={{ background: theme.soft_color, color: theme.primary_color, marginBottom: 8 }}
            >
              <PrimaryIcon size={14} /> {theme.display_name} Theme Active
            </span>
            <h1>Choose Your Website Template</h1>
            <p>
              Showing all 4 fixed tiers dynamically styled for{' '}
              <strong>{website.company_name}</strong> ({theme.display_name}).
            </p>
          </div>
          <Link to={`/builder?id=${website.id}`} className="btn btn-secondary btn-sm">
            <FileEdit size={15} /> Edit Business Info
          </Link>
        </div>

        {error && (
          <div className="alert alert-error">
            <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>{error}</span>
          </div>
        )}

        <div className="templates-grid">
          {templates.map((tpl) => {
            const isPremium = tpl.tier_name === 'Premium';
            const features = Array.isArray(tpl.included_features) ? tpl.included_features : [];

            return (
              <div
                key={tpl.id || tpl.tier_name}
                className={`template-card ${isPremium ? 'featured' : ''}`}
              >
                <div
                  className="template-mini-hero"
                  style={{
                    background: `linear-gradient(135deg, ${theme.secondary_color}, ${theme.primary_color})`,
                  }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span
                      className="badge"
                      style={{ background: 'rgba(255,255,255,0.2)', color: '#fff' }}
                    >
                      <PrimaryIcon size={13} /> {tpl.tier_name}
                    </span>
                    {isPremium && (
                      <span
                        className="badge"
                        style={{ background: theme.accent_color, color: '#fff' }}
                      >
                        <Sparkles size={12} /> Best Value
                      </span>
                    )}
                  </div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '1.08rem' }}>
                      {website.company_name}
                    </div>
                    <div style={{ fontSize: '0.8rem', opacity: 0.86 }}>{theme.display_name}</div>
                  </div>
                </div>

                <div className="template-card-body">
                  <div className="template-price">
                    ₹{Number(tpl.price).toLocaleString()}
                    <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--text-light)' }}>
                      /-
                    </span>
                  </div>

                  <ul className="feature-checklist">
                    {ALL_CAPABILITIES.map((cap) => {
                      const included = features.includes(cap);
                      return (
                        <li key={cap} className={included ? '' : 'excluded'}>
                          {included ? (
                            <Check size={16} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
                          ) : (
                            <Minus size={16} color="var(--text-light)" style={{ flexShrink: 0, marginTop: 2 }} />
                          )}
                          <span>{cap}</span>
                        </li>
                      );
                    })}
                  </ul>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => setPreviewTemplate(tpl)}
                    >
                      <Eye size={16} /> Live Preview
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ background: theme.primary_color }}
                      onClick={() =>
                        navigate(`/checkout?websiteId=${website.id}&templateId=${tpl.id}`)
                      }
                    >
                      Select &amp; Pay ₹{Number(tpl.price).toLocaleString()}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {previewTemplate && (
        <TemplatePreviewModal
          template={previewTemplate}
          website={website}
          theme={theme}
          onClose={() => setPreviewTemplate(null)}
          onSelectPlan={(tpl) => {
            setPreviewTemplate(null);
            navigate(`/checkout?websiteId=${website.id}&templateId=${tpl.id}`);
          }}
        />
      )}

      {checkoutTemplate && (
        <CheckoutModal
          website={website}
          template={checkoutTemplate}
          theme={theme}
          onClose={() => setCheckoutTemplate(null)}
        />
      )}
    </div>
  );
}

export default TemplateGallery;
