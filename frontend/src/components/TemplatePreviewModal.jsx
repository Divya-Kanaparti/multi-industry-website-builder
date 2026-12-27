// import { X, ArrowRight, LayoutTemplate } from 'lucide-react';
// import { getIndustryTheme } from '../data/industries';

// export default function TemplatePreviewModal({ website, tier, onClose, onSelect }) {
//   if (!tier || !website) return null;
//   const theme = getIndustryTheme(website.industry);

//   return (
//     <div className="modal-backdrop" role="dialog" aria-modal="true">
//       <div className="modal-panel">
//         <div className="modal-header">
//           <div>
//             <div style={{ fontWeight: 800, fontSize: '1.05rem' }}>
//               {tier.tierName} Template — ₹{tier.price.toLocaleString('en-IN')}/-
//             </div>
//             <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
//               Industry Theme: <strong>{theme.label}</strong>
//             </div>
//           </div>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//             <button
//               type="button"
//               className="btn btn-primary btn-sm"
//               onClick={() => onSelect(tier.id)}
//             >
//               Select &amp; Checkout
//               <ArrowRight size={15} />
//             </button>
//             <button
//               type="button"
//               className="btn btn-secondary btn-sm"
//               aria-label="Close preview"
//               onClick={onClose}
//             >
//               <X size={16} />
//             </button>
//           </div>
//         </div>

//         {/* Integration Slot for Teammate's Template Renderer */}
//         <div
//           className="modal-body"
//           style={{
//             padding: 36,
//             background: 'var(--bg)',
//             display: 'grid',
//             placeItems: 'center',
//             minHeight: 380,
//           }}
//         >
//           <div
//             className="card"
//             style={{ maxWidth: 560, width: '100%', textAlign: 'center', borderStyle: 'dashed' }}
//           >
//             <div className="card-body" style={{ padding: '36px 24px' }}>
//               <div
//                 style={{
//                   width: 54,
//                   height: 54,
//                   borderRadius: 12,
//                   background: theme.softBg,
//                   color: theme.primaryColor,
//                   display: 'grid',
//                   placeItems: 'center',
//                   margin: '0 auto 14px',
//                 }}
//               >
//                 <LayoutTemplate size={26} />
//               </div>
//               <h3 style={{ margin: '0 0 8px', fontSize: '1.15rem' }}>
//                 {tier.tierName} Template Preview ({theme.label})
//               </h3>
//               <p style={{ margin: '0 0 16px', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
//                 Preview container ready for <strong>{website.companyName}</strong>.
//                 Connect the teammate&apos;s template component here during integration.
//               </p>
//               <div
//                 style={{
//                   textAlign: 'left',
//                   background: 'var(--surface-muted)',
//                   borderRadius: 'var(--radius-sm)',
//                   padding: '12px 14px',
//                   fontSize: '0.82rem',
//                   color: 'var(--text-muted)',
//                 }}
//               >
//                 <div><strong>Website ID:</strong> {website.id}</div>
//                 <div><strong>Industry:</strong> {website.industry}</div>
//                 <div><strong>Selected Tier:</strong> {tier.id} (₹{tier.price.toLocaleString('en-IN')}/-)</div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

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