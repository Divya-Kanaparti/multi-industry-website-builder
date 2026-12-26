import React, { useState } from 'react';
import { X, Monitor, Smartphone, CheckCircle2 } from 'lucide-react';
import BasicTemplate from './tiers/BasicTemplate';
import StandardTemplate from './tiers/StandardTemplate';
import ProfessionalTemplate from './tiers/ProfessionalTemplate';
import PremiumTemplate from './tiers/PremiumTemplate';

function renderTierComponent(tierName, website, theme) {
  switch (tierName) {
    case 'Basic':
      return <BasicTemplate website={website} theme={theme} />;
    case 'Standard':
      return <StandardTemplate website={website} theme={theme} />;
    case 'Professional':
      return <ProfessionalTemplate website={website} theme={theme} />;
    case 'Premium':
      return <PremiumTemplate website={website} theme={theme} />;
    default:
      return <BasicTemplate website={website} theme={theme} />;
  }
}

function TemplatePreviewModal({ template, website, theme, onClose, onSelectPlan }) {
  const [viewport, setViewport] = useState('desktop');

  if (!template || !website) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel modal-panel-xl" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <strong style={{ fontSize: '1.05rem' }}>
              {template.tier_name} Template Preview — ₹{Number(template.price).toLocaleString()}/-
            </strong>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              {theme.display_name} Theme • {website.company_name}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ display: 'flex', gap: 4, background: 'var(--surface-subtle)', padding: 4, borderRadius: 8 }}>
              <button
                type="button"
                className={`btn btn-sm ${viewport === 'desktop' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ border: 'none' }}
                onClick={() => setViewport('desktop')}
              >
                <Monitor size={14} /> Desktop
              </button>
              <button
                type="button"
                className={`btn btn-sm ${viewport === 'mobile' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ border: 'none' }}
                onClick={() => setViewport('mobile')}
              >
                <Smartphone size={14} /> Mobile
              </button>
            </div>

            <button
              type="button"
              className="btn btn-success btn-sm"
              onClick={() => onSelectPlan(template)}
            >
              <CheckCircle2 size={15} /> Select This Plan (₹{Number(template.price).toLocaleString()})
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onClose}
              aria-label="Close preview"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ background: '#e2e8f0' }}>
          <div className={`preview-viewport-shell ${viewport}`}>
            {renderTierComponent(template.tier_name, website, theme)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TemplatePreviewModal;
