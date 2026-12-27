
import { X, ArrowRight } from 'lucide-react';

import TemplateRenderer from
  '../template-engine/templates/TemplateRenderer';

import { getIndustryTheme } from '../data/industries';


export default function TemplatePreviewModal({
  website,
  tier,
  industryTheme = null,
  onClose,
  onSelect
}) {

  if (!tier || !website) return null;

  const theme = getIndustryTheme(website.industry);

  const tierName =
    tier.tierName ||
    tier.tier_name;

  const price = Number(tier.price);

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Website template preview"
    >
      <div className="modal-panel">

        <div className="modal-header">

          <div>

            <div style={{
              fontWeight: 800,
              fontSize: '1.05rem'
            }}>
              {tierName} Template — ₹
              {price.toLocaleString('en-IN')}
            </div>

            <div style={{
              fontSize: '0.82rem',
              color: 'var(--text-muted)'
            }}>
              Industry Theme: <strong>{theme.label}</strong>
            </div>

          </div>

          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10
          }}>

            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onSelect(tier.id)}
            >
              Select & Checkout
              <ArrowRight size={15} />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              aria-label="Close preview"
              onClick={onClose}
            >
              <X size={16} />
            </button>

          </div>

        </div>

        <div
          className="modal-body"
          style={{
            padding: 0,
            overflow: 'auto',
            maxHeight: '80vh'
          }}
        >

          <TemplateRenderer
            business={website}
            template={tier}
            theme={industryTheme}
            mode="preview"
          />

        </div>

      </div>
    </div>
  );
}