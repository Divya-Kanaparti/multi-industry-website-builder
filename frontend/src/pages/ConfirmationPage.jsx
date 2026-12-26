// import { useEffect, useState } from 'react';
// import { useParams, useLocation, Link } from 'react-router-dom';
// import { CheckCircle2, Copy, Check, ExternalLink, LayoutDashboard } from 'lucide-react';
// import { websiteApi } from '../api/endpoints';
// import { useToast } from '../components/Toast';

// export default function ConfirmationPage() {
//   const { id } = useParams();
//   const location = useLocation();
//   const { showToast } = useToast();

//   const [siteInfo, setSiteInfo] = useState(location.state || null);
//   const [copied, setCopied] = useState(false);

//   useEffect(() => {
//     if (siteInfo?.slug) return;
//     (async () => {
//       try {
//         const site = await websiteApi.getById(id);
//         setSiteInfo({
//           slug: site.slug,
//           transactionRef: site.transactionRef || 'PAID-VERIFIED',
//           amount: site.paidAmount,
//           companyName: site.companyName,
//         });
//       } catch {
//         // Ignore if already provided via route state
//       }
//     })();
//   }, [id, siteInfo?.slug]);

//   const publicPath = siteInfo?.slug ? `/site/${siteInfo.slug}` : '';
//   const fullPublicUrl = publicPath ? `${window.location.origin}${publicPath}` : '';

//   const handleCopy = async () => {
//     if (!fullPublicUrl) return;
//     try {
//       await navigator.clipboard.writeText(fullPublicUrl);
//       setCopied(true);
//       showToast('Public URL copied to clipboard!', 'success');
//       setTimeout(() => setCopied(false), 2500);
//     } catch {
//       showToast('Failed to copy URL.', 'error');
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="card" style={{ width: '100%', maxWidth: 560 }}>
//         <div className="card-body" style={{ textAlign: 'center', padding: '36px 28px' }}>
//           <div
//             style={{
//               width: 64,
//               height: 64,
//               borderRadius: '50%',
//               background: 'var(--success-soft)',
//               color: 'var(--success)',
//               display: 'grid',
//               placeItems: 'center',
//               margin: '0 auto 18px',
//             }}
//           >
//             <CheckCircle2 size={34} />
//           </div>

//           <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', margin: '0 0 8px' }}>
//             Payment Confirmed &amp; Site Published!
//           </h1>
//           <p style={{ color: 'var(--text-muted)', margin: '0 0 24px' }}>
//             {siteInfo?.companyName ? (
//               <>
//                 <strong>{siteInfo.companyName}</strong> is now live on its custom public URL.
//               </>
//             ) : (
//               'Your business website is now live on its custom public URL.'
//             )}
//           </p>

//           {(siteInfo?.transactionRef || siteInfo?.amount) && (
//             <div
//               style={{
//                 background: 'var(--surface-muted)',
//                 borderRadius: 'var(--radius-sm)',
//                 padding: '12px 16px',
//                 marginBottom: 20,
//                 display: 'flex',
//                 justifyContent: 'space-between',
//                 fontSize: '0.86rem',
//                 flexWrap: 'wrap',
//                 gap: 8,
//               }}
//             >
//               <span>
//                 Transaction Ref: <strong>{siteInfo.transactionRef}</strong>
//               </span>
//               {siteInfo.amount && (
//                 <span>
//                   Amount Paid: <strong>₹{Number(siteInfo.amount).toLocaleString('en-IN')}/-</strong>
//                 </span>
//               )}
//             </div>
//           )}

//           {fullPublicUrl && (
//             <div style={{ textAlign: 'left', marginBottom: 24 }}>
//               <label className="form-label" style={{ display: 'block', marginBottom: 6 }}>
//                 Your Live Public URL
//               </label>
//               <div
//                 style={{
//                   display: 'flex',
//                   alignItems: 'center',
//                   gap: 8,
//                   padding: '10px 12px',
//                   border: '1px solid var(--border-strong)',
//                   borderRadius: 'var(--radius-sm)',
//                   background: '#fff',
//                 }}
//               >
//                 <code
//                   style={{
//                     flex: 1,
//                     fontSize: '0.86rem',
//                     color: 'var(--primary)',
//                     overflow: 'hidden',
//                     textOverflow: 'ellipsis',
//                     whiteSpace: 'nowrap',
//                   }}
//                 >
//                   {fullPublicUrl}
//                 </code>
//                 <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
//                   {copied ? <Check size={14} /> : <Copy size={14} />}
//                   {copied ? 'Copied' : 'Copy Link'}
//                 </button>
//               </div>
//             </div>
//           )}

//           <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
//             {publicPath && (
//               <Link to={publicPath} target="_blank" rel="noreferrer" className="btn btn-primary">
//                 <ExternalLink size={16} />
//                 Open Live Website
//               </Link>
//             )}
//             <Link to="/dashboard" className="btn btn-secondary">
//               <LayoutDashboard size={16} />
//               Back to Dashboard
//             </Link>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';

import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  LayoutDashboard,
  AlertCircle,
} from 'lucide-react';

import {
  websiteApi,
  ordersApi,
  publicApi,
} from '../api/endpoints';

import { useToast } from '../components/Toast';

export default function ConfirmationPage() {
  const { id } = useParams();
  const { showToast } = useToast();

  const [siteInfo, setSiteInfo] = useState(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Verify payment and publication using backend data
  useEffect(() => {
    let cancelled = false;

    const verifyPublication = async () => {
      setLoading(true);
      setError('');
      setSiteInfo(null);

      try {
        const site = await websiteApi.getById(id);

        if (!site.slug) {
          throw new Error(
            'This website has not been published yet.'
          );
        }

        const [publicSite, orders] = await Promise.all([
          publicApi.getSiteBySlug(site.slug),
          ordersApi.list(),
        ]);

        if (
          publicSite.published !== true ||
          !publicSite.template
        ) {
          throw new Error(
            'Website publication has not been confirmed.'
          );
        }

        // Find the latest successful payment
        // for this website and its published template
        const paidOrder = orders
          .filter(
            (order) =>
              String(order.websiteId) === String(site.id) &&
              String(order.templateId) ===
                String(publicSite.template.id) &&
              order.paymentStatus === 'paid'
          )
          .sort(
            (a, b) => Number(b.id) - Number(a.id)
          )[0];

        if (!paidOrder) {
          throw new Error(
            'No successful payment was found for this website.'
          );
        }

        if (cancelled) return;

        setSiteInfo({
          slug: site.slug,
          companyName: site.companyName,
          transactionRef: paidOrder.transactionRef,
          amount: paidOrder.amount,
          tierName: publicSite.template.tier_name,
        });

      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              'Unable to verify payment confirmation.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    verifyPublication();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Generate frontend public website URL
  const publicPath = siteInfo?.slug
    ? `/site/${encodeURIComponent(siteInfo.slug)}`
    : '';

  const fullPublicUrl = publicPath
    ? `${window.location.origin}${publicPath}`
    : '';

  // Copy public website link
  const handleCopy = async () => {
    if (!fullPublicUrl) return;

    try {
      await navigator.clipboard.writeText(fullPublicUrl);

      setCopied(true);

      showToast(
        'Public URL copied to clipboard!',
        'success'
      );

      setTimeout(() => setCopied(false), 2500);

    } catch {
      showToast('Failed to copy URL.', 'error');
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="page-shell">
        <div
          className="container"
          style={{
            textAlign: 'center',
            padding: '80px 20px',
          }}
        >
          <div
            className="spinner spinner-dark"
            style={{
              margin: '0 auto 12px',
              width: 28,
              height: 28,
            }}
          />

          <p style={{ color: 'var(--text-muted)' }}>
            Verifying payment and website publication...
          </p>
        </div>
      </div>
    );
  }

  // Unverified payment state
  if (error || !siteInfo) {
    return (
      <div className="auth-wrapper">
        <div
          className="card"
          style={{ width: '100%', maxWidth: 560 }}
        >
          <div
            className="card-body"
            style={{ padding: '28px' }}
          >
            <div className="alert alert-danger">
              <AlertCircle size={18} />

              <span>
                {error || 'Payment could not be verified.'}
              </span>
            </div>

            <Link
              to="/dashboard"
              className="btn btn-secondary"
              style={{ marginTop: 16 }}
            >
              <LayoutDashboard size={16} />
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Successful payment confirmation
  return (
    <div className="auth-wrapper">
      <div
        className="card"
        style={{
          width: '100%',
          maxWidth: 560,
        }}
      >
        <div
          className="card-body"
          style={{
            textAlign: 'center',
            padding: '36px 28px',
          }}
        >

          {/* Success Icon */}
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background: 'var(--success-soft)',
              color: 'var(--success)',
              display: 'grid',
              placeItems: 'center',
              margin: '0 auto 18px',
            }}
          >
            <CheckCircle2 size={34} />
          </div>

          {/* Success Message */}
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.65rem',
              margin: '0 0 8px',
            }}
          >
            Payment Confirmed &amp; Site Published!
          </h1>

          <p
            style={{
              color: 'var(--text-muted)',
              margin: '0 0 24px',
            }}
          >
            <strong>{siteInfo.companyName}</strong>{' '}
            is now live on its custom public URL.
          </p>

          {/* Payment Details */}
          <div
            style={{
              background: 'var(--surface-muted)',
              borderRadius: 'var(--radius-sm)',
              padding: '12px 16px',
              marginBottom: 20,
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.86rem',
              flexWrap: 'wrap',
              gap: 8,
            }}
          >
            <span>
              Transaction Ref:{' '}
              <strong>
                {siteInfo.transactionRef || 'Not available'}
              </strong>
            </span>

            <span>
              Template:{' '}
              <strong>{siteInfo.tierName}</strong>
            </span>

            <span>
              Sandbox Amount:{' '}
              <strong>
                ₹{Number(siteInfo.amount).toLocaleString('en-IN')}/-
              </strong>
            </span>
          </div>

          {/* Public URL */}
          <div
            style={{
              textAlign: 'left',
              marginBottom: 24,
            }}
          >
            <label
              className="form-label"
              style={{
                display: 'block',
                marginBottom: 6,
              }}
            >
              Your Live Public URL
            </label>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 12px',
                border: '1px solid var(--border-strong)',
                borderRadius: 'var(--radius-sm)',
                background: '#fff',
              }}
            >
              <code
                style={{
                  flex: 1,
                  fontSize: '0.86rem',
                  color: 'var(--primary)',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {fullPublicUrl}
              </code>

              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={handleCopy}
              >
                {copied ? (
                  <Check size={14} />
                ) : (
                  <Copy size={14} />
                )}

                {copied ? 'Copied' : 'Copy Link'}
              </button>
            </div>
          </div>

          {/* Navigation Actions */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 12,
              flexWrap: 'wrap',
            }}
          >

            <Link
              to={publicPath}
              target="_blank"
              rel="noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} />
              Open Live Website
            </Link>

            <Link
              to="/dashboard"
              className="btn btn-secondary"
            >
              <LayoutDashboard size={16} />
              Back to Dashboard
            </Link>

          </div>
        </div>
      </div>
    </div>
  );
}