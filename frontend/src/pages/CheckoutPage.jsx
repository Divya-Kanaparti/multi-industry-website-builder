// import { useEffect, useState } from 'react';
// import { useParams, useSearchParams, useNavigate, Link } from 'react-router-dom';
// import {
//   CreditCard,
//   Smartphone,
//   Building,
//   ShieldCheck,
//   ArrowLeft,
//   AlertCircle,
//   Lock,
// } from 'lucide-react';
// import { websiteApi, ordersApi } from '../api/endpoints';
// import { getIndustryTheme, getTemplateTier } from '../data/industries';
// import { useToast } from '../components/Toast';

// export default function CheckoutPage() {
//   const { id } = useParams();
//   const [searchParams] = useSearchParams();
//   const navigate = useNavigate();
//   const { showToast } = useToast();

//   const templateId = searchParams.get('template') || 'basic';
//   const tier = getTemplateTier(templateId);

//   const [website, setWebsite] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [paying, setPaying] = useState(false);
//   const [error, setError] = useState('');
//   const [paymentMethod, setPaymentMethod] = useState('card');
//   const [cardForm, setCardForm] = useState({
//     name: '',
//     number: '4242 4242 4242 4242',
//     expiry: '12/28',
//     cvv: '123',
//   });
//   const [upiId, setUpiId] = useState('demo@upi');

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setError('');
//       try {
//         const site = await websiteApi.getById(id);
//         if (!cancelled) setWebsite(site);
//       } catch (err) {
//         if (!cancelled) setError(err.message || 'Could not load website for checkout.');
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [id]);

//   const handlePay = async (e) => {
//     e.preventDefault();
//     setError('');

//     if (paymentMethod === 'card' && (!cardForm.number.trim() || !cardForm.expiry.trim() || !cardForm.cvv.trim())) {
//       setError('Please complete the test card fields.');
//       return;
//     }
//     if (paymentMethod === 'upi' && !upiId.includes('@')) {
//       setError('Enter a valid test UPI ID (e.g., demo@upi).');
//       return;
//     }

//     setPaying(true);
//     try {
//       const result = await ordersApi.checkout({
//         websiteId: id,
//         templateId: tier.id,
//         paymentMethod,
//       });
//       showToast('Payment successful! Your website is now live.', 'success');
//       navigate(`/websites/${id}/confirmation`, {
//         replace: true,
//         state: {
//           slug: result.slug || result.website?.slug,
//           transactionRef: result.transactionRef || result.order?.transactionRef,
//           amount: tier.price,
//           tierName: tier.tierName,
//           companyName: website?.companyName,
//         },
//       });
//     } catch (err) {
//       setError(err.message || 'Payment failed. Please try again.');
//     } finally {
//       setPaying(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="page-shell">
//         <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
//           <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 28, height: 28 }} />
//           <p style={{ color: 'var(--text-muted)' }}>Preparing checkout...</p>
//         </div>
//       </div>
//     );
//   }

//   if (!website) {
//     return (
//       <div className="page-shell">
//         <div className="container" style={{ maxWidth: 600 }}>
//           <div className="alert alert-danger">
//             <AlertCircle size={18} />
//             <span>{error || 'Website not found.'}</span>
//           </div>
//           <Link to="/dashboard" className="btn btn-secondary" style={{ marginTop: 16 }}>
//             Back to Dashboard
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const theme = getIndustryTheme(website.industry);

//   return (
//     <div className="page-shell">
//       <div className="container" style={{ maxWidth: 960 }}>
//         <Link
//           to={`/websites/${id}/templates`}
//           style={{
//             display: 'inline-flex',
//             alignItems: 'center',
//             gap: 6,
//             fontSize: '0.875rem',
//             color: 'var(--text-muted)',
//             marginBottom: 10,
//           }}
//         >
//           <ArrowLeft size={15} /> Back to Templates
//         </Link>

//         <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', margin: '0 0 24px' }}>
//           Complete Checkout
//         </h1>

//         <div className="grid-2" style={{ alignItems: 'start' }}>
//           {/* Order Summary */}
//           <div className="card">
//             <div className="card-body">
//               <h2 style={{ fontSize: '1.15rem', margin: '0 0 16px' }}>Order Summary</h2>
//               <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.94rem' }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <span style={{ color: 'var(--text-muted)' }}>Business Name</span>
//                   <strong>{website.companyName}</strong>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <span style={{ color: 'var(--text-muted)' }}>Industry Theme</span>
//                   <span className="badge" style={{ background: theme.softBg, color: theme.primaryColor }}>
//                     {theme.label}
//                   </span>
//                 </div>
//                 <div style={{ display: 'flex', justifyContent: 'space-between' }}>
//                   <span style={{ color: 'var(--text-muted)' }}>Selected Tier</span>
//                   <strong>{tier.tierName}</strong>
//                 </div>
//                 <div
//                   style={{
//                     borderTop: '1px solid var(--border)',
//                     paddingTop: 14,
//                     marginTop: 4,
//                     display: 'flex',
//                     justifyContent: 'space-between',
//                     alignItems: 'center',
//                     fontSize: '1.15rem',
//                   }}
//                 >
//                   <span style={{ fontWeight: 700 }}>Total Payable</span>
//                   <strong style={{ fontSize: '1.45rem', color: 'var(--primary)' }}>
//                     ₹{tier.price.toLocaleString('en-IN')}/-
//                   </strong>
//                 </div>
//               </div>

//               <div className="alert alert-info" style={{ marginTop: 20 }}>
//                 <ShieldCheck size={18} style={{ flexShrink: 0, marginTop: 2 }} />
//                 <div style={{ fontSize: '0.82rem' }}>
//                   <strong>Test / Sandbox Mode:</strong> Simulated payment gateway. No real money is
//                   charged. Your unique public URL will be generated immediately after confirmation.
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Simulated Payment Form */}
//           <form onSubmit={handlePay} className="card">
//             <div className="card-body">
//               <h2 style={{ fontSize: '1.15rem', margin: '0 0 16px' }}>Payment Method (Sandbox)</h2>

//               {error && (
//                 <div className="alert alert-danger" style={{ marginBottom: 16 }}>
//                   <AlertCircle size={18} />
//                   <span>{error}</span>
//                 </div>
//               )}

//               <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 20 }}>
//                 {[
//                   { id: 'card', label: 'Card', icon: CreditCard },
//                   { id: 'upi', label: 'UPI', icon: Smartphone },
//                   { id: 'netbanking', label: 'Netbanking', icon: Building },
//                 ].map((m) => {
//                   const Icon = m.icon;
//                   const active = paymentMethod === m.id;
//                   return (
//                     <button
//                       key={m.id}
//                       type="button"
//                       onClick={() => setPaymentMethod(m.id)}
//                       style={{
//                         padding: '12px 10px',
//                         borderRadius: 'var(--radius-sm)',
//                         border: `1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
//                         background: active ? 'var(--primary-soft)' : '#fff',
//                         color: active ? 'var(--primary)' : 'var(--text-muted)',
//                         display: 'flex',
//                         flexDirection: 'column',
//                         alignItems: 'center',
//                         gap: 6,
//                         fontWeight: 600,
//                         fontSize: '0.85rem',
//                         cursor: 'pointer',
//                       }}
//                     >
//                       <Icon size={18} />
//                       {m.label}
//                     </button>
//                   );
//                 })}
//               </div>

//               {paymentMethod === 'card' && (
//                 <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
//                   <div className="form-group">
//                     <label className="form-label">Cardholder Name</label>
//                     <input
//                       type="text"
//                       className="form-input"
//                       placeholder="Name on card"
//                       value={cardForm.name}
//                       onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
//                     />
//                   </div>
//                   <div className="form-group">
//                     <label className="form-label">Test Card Number</label>
//                     <input
//                       type="text"
//                       className="form-input"
//                       value={cardForm.number}
//                       onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
//                     />
//                   </div>
//                   <div className="grid-2">
//                     <div className="form-group">
//                       <label className="form-label">Expiry</label>
//                       <input
//                         type="text"
//                         className="form-input"
//                         value={cardForm.expiry}
//                         onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
//                       />
//                     </div>
//                     <div className="form-group">
//                       <label className="form-label">CVV</label>
//                       <input
//                         type="password"
//                         className="form-input"
//                         value={cardForm.cvv}
//                         onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
//                       />
//                     </div>
//                   </div>
//                 </div>
//               )}

//               {paymentMethod === 'upi' && (
//                 <div className="form-group">
//                   <label className="form-label">Test UPI ID</label>
//                   <input
//                     type="text"
//                     className="form-input"
//                     value={upiId}
//                     onChange={(e) => setUpiId(e.target.value)}
//                     placeholder="demo@upi"
//                   />
//                 </div>
//               )}

//               {paymentMethod === 'netbanking' && (
//                 <div className="form-group">
//                   <label className="form-label">Select Test Bank</label>
//                   <select className="form-select" defaultValue="sbi">
//                     <option value="sbi">State Bank of India (Sandbox)</option>
//                     <option value="hdfc">HDFC Bank (Sandbox)</option>
//                     <option value="icici">ICICI Bank (Sandbox)</option>
//                   </select>
//                 </div>
//               )}

//               <button
//                 type="submit"
//                 className="btn btn-primary btn-lg"
//                 disabled={paying}
//                 style={{ width: '100%', marginTop: 22 }}
//               >
//                 {paying ? <span className="spinner" /> : <Lock size={17} />}
//                 {paying
//                   ? 'Processing Sandbox Payment...'
//                   : `Pay ₹${tier.price.toLocaleString('en-IN')}/- & Publish`}
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from 'react';
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from 'react-router-dom';

import {
  CreditCard,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  Lock,
} from 'lucide-react';

import {
  websiteApi,
  templatesApi,
  ordersApi,
} from '../api/endpoints';

import { getIndustryTheme } from '../data/industries';
import { useToast } from '../components/Toast';

export default function CheckoutPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const navigate = useNavigate();
  const { showToast } = useToast();

  const templateId = searchParams.get('template');

  const [website, setWebsite] = useState(null);
  const [tier, setTier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');

  // Load website and actual backend template
  useEffect(() => {
    let cancelled = false;

    const loadCheckout = async () => {
      setLoading(true);
      setError('');
      setWebsite(null);
      setTier(null);

      try {
        if (
          !templateId ||
          !/^[1-9]\d*$/.test(templateId)
        ) {
          throw new Error(
            'Please select a valid template before checkout.'
          );
        }

        const site = await websiteApi.getById(id);

        const selectedTier = await templatesApi.getById(
          templateId,
          site.industry
        );

        if (
          !Number.isInteger(selectedTier.id) ||
          !Number.isFinite(selectedTier.price) ||
          selectedTier.price < 0
        ) {
          throw new Error('Invalid template details.');
        }

        if (cancelled) return;

        setWebsite(site);
        setTier(selectedTier);

      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              'Could not load website for checkout.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadCheckout();

    return () => {
      cancelled = true;
    };
  }, [id, templateId]);

  // Process mock payment and publish website
  const handlePay = async (e) => {
    e.preventDefault();

    if (paying || !website || !tier) return;

    setError('');
    setPaying(true);

    try {
      const result = await ordersApi.checkout({
        websiteId: website.id,
        templateId: tier.id,
        paymentMethod: 'mock_sandbox',
      });

      const slug = result.slug || result.website?.slug;

      if (
        result.order?.paymentStatus !== 'paid' ||
        !slug
      ) {
        throw new Error(
          'Payment or publishing could not be confirmed. Please check your dashboard.'
        );
      }

      showToast(
        'Payment successful! Your website is now live.',
        'success'
      );

      // Navigate to confirmation with backend response
      navigate(`/websites/${id}/confirmation`, {
        replace: true,
        state: {
          orderId: result.order.id,
          slug,
          liveUrl: result.liveUrl,
          transactionRef: result.order.transactionRef,
          amount: result.order.amount,
          tierName: tier.tierName,
          companyName: website.companyName,
        },
      });

    } catch (err) {
      setError(
        err.message ||
          'Payment failed. Please check your dashboard before trying again.'
      );

    } finally {
      setPaying(false);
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
            Preparing checkout...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (!website || !tier) {
    return (
      <div className="page-shell">
        <div
          className="container"
          style={{ maxWidth: 600 }}
        >
          <div className="alert alert-danger">
            <AlertCircle size={18} />

            <span>
              {error || 'Website or template not found.'}
            </span>
          </div>

          <Link
            to={`/websites/${id}/templates`}
            className="btn btn-secondary"
            style={{ marginTop: 16 }}
          >
            Back to Templates
          </Link>
        </div>
      </div>
    );
  }

  const theme = getIndustryTheme(website.industry);

  return (
    <div className="page-shell">
      <div
        className="container"
        style={{ maxWidth: 960 }}
      >

        <Link
          to={`/websites/${id}/templates`}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            marginBottom: 10,
          }}
        >
          <ArrowLeft size={15} />
          Back to Templates
        </Link>

        <h1
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1.75rem',
            margin: '0 0 24px',
          }}
        >
          Complete Checkout
        </h1>

        <div
          className="grid-2"
          style={{ alignItems: 'start' }}
        >

          {/* Order Summary */}
          <div className="card">
            <div className="card-body">
              <h2
                style={{
                  fontSize: '1.15rem',
                  margin: '0 0 16px',
                }}
              >
                Order Summary
              </h2>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '0.94rem',
                }}
              >

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    Business Name
                  </span>

                  <strong>{website.companyName}</strong>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    Industry Theme
                  </span>

                  <span
                    className="badge"
                    style={{
                      background: theme.softBg,
                      color: theme.primaryColor,
                    }}
                  >
                    {theme.label}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                  }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>
                    Selected Tier
                  </span>

                  <strong>{tier.tierName}</strong>
                </div>

                <div
                  style={{
                    borderTop: '1px solid var(--border)',
                    paddingTop: 14,
                    marginTop: 4,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '1.15rem',
                  }}
                >
                  <span style={{ fontWeight: 700 }}>
                    Total Payable
                  </span>

                  <strong
                    style={{
                      fontSize: '1.45rem',
                      color: 'var(--primary)',
                    }}
                  >
                    ₹{tier.price.toLocaleString('en-IN')}/-
                  </strong>
                </div>
              </div>

              <div
                className="alert alert-info"
                style={{ marginTop: 20 }}
              >
                <ShieldCheck
                  size={18}
                  style={{
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                />

                <div style={{ fontSize: '0.82rem' }}>
                  <strong>Test / Sandbox Mode:</strong>{' '}
                  Simulated payment gateway. No real money
                  is charged. Your unique public URL will
                  be generated after successful checkout.
                </div>
              </div>

            </div>
          </div>

          {/* Mock Payment Form */}
          <form
            onSubmit={handlePay}
            className="card"
          >
            <div className="card-body">

              <h2
                style={{
                  fontSize: '1.15rem',
                  margin: '0 0 16px',
                }}
              >
                Payment Method (Sandbox)
              </h2>

              {error && (
                <div
                  className="alert alert-danger"
                  role="alert"
                  style={{ marginBottom: 16 }}
                >
                  <AlertCircle size={18} />
                  <span>{error}</span>
                </div>
              )}

              <div
                style={{
                  padding: '16px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1.5px solid var(--primary)',
                  background: 'var(--primary-soft)',
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 12,
                  marginBottom: 20,
                }}
              >
                <CreditCard size={24} />

                <div>
                  <strong>Mock Sandbox Payment</strong>

                  <p
                    style={{
                      margin: '4px 0 0',
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    Simulated payment for project
                    demonstration.
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 12,
                  fontSize: '0.9rem',
                  color: 'var(--text-muted)',
                }}
              >
                <div>
                  <strong>Payment Mode:</strong> Test Mode
                </div>

                <div>
                  <strong>Template:</strong> {tier.tierName}
                </div>

                <div>
                  <strong>Amount:</strong>{' '}
                  ₹{tier.price.toLocaleString('en-IN')}
                </div>

                <p style={{ margin: 0 }}>
                  No bank account, card details or UPI
                  credentials are required. Click below
                  to simulate payment and publish your
                  website.
                </p>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg"
                disabled={paying}
                style={{
                  width: '100%',
                  marginTop: 22,
                }}
              >
                {paying ? (
                  <span className="spinner" />
                ) : (
                  <Lock size={17} />
                )}

                {paying
                  ? 'Processing Sandbox Payment...'
                  : `Simulate ₹${tier.price.toLocaleString('en-IN')}/- & Publish`}
              </button>

            </div>
          </form>

        </div>
      </div>
    </div>
  );
}