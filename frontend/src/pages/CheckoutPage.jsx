import { useEffect, useState, useMemo } from 'react';
import {
  useParams,
  useSearchParams,
  useNavigate,
  Link,
} from 'react-router-dom';

import {
  QrCode,
  CreditCard,
  Smartphone,
  Building,
  ShieldCheck,
  ArrowLeft,
  AlertCircle,
  Lock,
  CheckCircle2,
} from 'lucide-react';

import {
  websiteApi,
  templatesApi,
  ordersApi,
} from '../api/endpoints';

import { getIndustryTheme } from '../data/industries';
import { useToast } from '../components/Toast';

const BANKS = [
  { id: 'sbi', name: 'State Bank of India' },
  { id: 'hdfc', name: 'HDFC Bank' },
  { id: 'icici', name: 'ICICI Bank' },
  { id: 'axis', name: 'Axis Bank' },
  { id: 'kotak', name: 'Kotak Mahindra Bank' },
  { id: 'pnb', name: 'Punjab National Bank' },
];

function UpiQrMatrix({ seedText }) {
  const size = 21;
  const cells = useMemo(() => {
    const grid = Array.from({ length: size }, () => Array(size).fill(false));

    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r += 1) {
        for (let c = 0; c < 7; c += 1) {
          const isBorder = r === 0 || r === 6 || c === 0 || c === 6;
          const isCenter = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = isBorder || isCenter;
        }
      }
    };

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    let hash = 2166136261;
    for (let i = 0; i < seedText.length; i += 1) {
      hash ^= seedText.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < size; r += 1) {
      for (let c = 0; c < size; c += 1) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= size - 8;
        const inBottomLeft = r >= size - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;
        hash ^= (r * 31 + c * 17) & 0xff;
        hash = Math.imul(hash, 16777619);
        grid[r][c] = (hash >>> 0) % 2 === 0;
      }
    }
    return grid;
  }, [seedText]);

  return (
    <svg
      width="176"
      height="176"
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="UPI Payment QR Code"
      style={{
        background: '#ffffff',
        padding: 10,
        borderRadius: 12,
        border: '1px solid var(--border-strong)',
        boxShadow: 'var(--shadow-sm)',
      }}
    >
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? <rect key={`${r}-${c}`} x={c} y={r} width="1" height="1" fill="#0f172a" /> : null
        )
      )}
    </svg>
  );
}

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

  const [paymentMethod, setPaymentMethod] = useState('upi_qr');
  const [qrConfirmed, setQrConfirmed] = useState(false);
  const [cardForm, setCardForm] = useState({
    name: '',
    number: '',
    expiry: '',
    cvv: '',
  });
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('sbi');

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

  // Process payment and publish website
  const handlePay = async (e) => {
    e.preventDefault();

    if (paying || !website || !tier) return;

    setError('');

    if (paymentMethod === 'upi_qr' && !qrConfirmed) {
      setError('Please scan the UPI QR code and check the confirmation box before proceeding.');
      return;
    }

    if (paymentMethod === 'card') {
      const digits = cardForm.number.replace(/\s+/g, '');
      if (!cardForm.name.trim()) {
        setError('Enter the cardholder name.');
        return;
      }
      if (!/^\d{13,19}$/.test(digits)) {
        setError('Enter a valid 13–19 digit card number.');
        return;
      }
      if (!/^\d{2}\/\d{2}$/.test(cardForm.expiry.trim())) {
        setError('Enter card expiry in MM/YY format.');
        return;
      }
      if (!/^\d{3,4}$/.test(cardForm.cvv.trim())) {
        setError('Enter a valid 3 or 4 digit CVV.');
        return;
      }
    }

    if (paymentMethod === 'upi_id' && !/^[\w.-]+@[\w.-]+$/.test(upiId.trim())) {
      setError('Enter a valid UPI ID (e.g., name@okaxis).');
      return;
    }

    if (paymentMethod === 'netbanking' && !selectedBank) {
      setError('Please select your bank.');
      return;
    }

    setPaying(true);

    try {
      const result = await ordersApi.checkout({
        websiteId: website.id,
        templateId: tier.id,
        paymentMethod,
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

  const paymentOptions = [
    { id: 'upi_qr', label: 'UPI QR', icon: QrCode },
    { id: 'card', label: 'Cards', icon: CreditCard },
    { id: 'upi_id', label: 'UPI ID', icon: Smartphone },
    { id: 'netbanking', label: 'Netbanking', icon: Building },
  ];

  return (
    <div className="page-shell">
      <div
        className="container"
        style={{ maxWidth: 980 }}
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
                  Choose UPI QR, Card, UPI ID, or Netbanking.
                  Your unique public URL will be generated
                  after successful checkout.
                </div>
              </div>
            </div>
          </div>

          {/* Payment Options Form */}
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
                Select Payment Method
              </h2>

              {error && (
                <div
                  className="alert alert-danger"
                  role="alert"
                  style={{ marginBottom: 16 }}
                >
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{error}</span>
                </div>
              )}

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: 8,
                  marginBottom: 22,
                }}
              >
                {paymentOptions.map((m) => {
                  const Icon = m.icon;
                  const active = paymentMethod === m.id;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => {
                        setPaymentMethod(m.id);
                        setError('');
                      }}
                      style={{
                        padding: '12px 6px',
                        borderRadius: 'var(--radius-sm)',
                        border: `1.5px solid ${active ? 'var(--primary)' : 'var(--border)'}`,
                        background: active ? 'var(--primary-soft)' : '#fff',
                        color: active ? 'var(--primary)' : 'var(--text-muted)',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 6,
                        fontWeight: 600,
                        fontSize: '0.8rem',
                        cursor: 'pointer',
                      }}
                    >
                      <Icon size={18} />
                      <span>{m.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* 1. UPI QR */}
              {paymentMethod === 'upi_qr' && (
                <div
                  style={{
                    textAlign: 'center',
                    padding: '18px 16px',
                    background: 'var(--bg)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div style={{ fontSize: '0.88rem', fontWeight: 700, marginBottom: 12 }}>
                    Scan with any UPI App to Pay ₹{tier.price.toLocaleString('en-IN')}/-
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 12 }}>
                    <UpiQrMatrix seedText={`upi://pay?pa=siteforge@upi&pn=SiteForge&am=${tier.price}&tn=${id}`} />
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: 12 }}>
                    Merchant UPI: <code>siteforge@upi</code>
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'center',
                      gap: 8,
                      flexWrap: 'wrap',
                      marginBottom: 14,
                    }}
                  >
                    {['GPay', 'PhonePe', 'Paytm', 'BHIM'].map((app) => (
                      <span key={app} className="badge badge-neutral">
                        {app}
                      </span>
                    ))}
                  </div>
                  <label
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      color: qrConfirmed ? 'var(--success)' : 'var(--text)',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={qrConfirmed}
                      onChange={(e) => setQrConfirmed(e.target.checked)}
                    />
                    <CheckCircle2 size={16} />
                    I have completed the UPI QR payment
                  </label>
                </div>
              )}

              {/* 2. Cards */}
              {paymentMethod === 'card' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div className="form-group">
                    <label className="form-label">Cardholder Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="Name on card"
                      value={cardForm.name}
                      onChange={(e) => setCardForm({ ...cardForm, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Card Number</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={19}
                      className="form-input"
                      placeholder="1234 5678 9012 3456"
                      value={cardForm.number}
                      onChange={(e) => setCardForm({ ...cardForm, number: e.target.value })}
                    />
                  </div>
                  <div className="grid-2">
                    <div className="form-group">
                      <label className="form-label">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        maxLength={5}
                        className="form-input"
                        placeholder="12/28"
                        value={cardForm.expiry}
                        onChange={(e) => setCardForm({ ...cardForm, expiry: e.target.value })}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        className="form-input"
                        placeholder="•••"
                        value={cardForm.cvv}
                        onChange={(e) => setCardForm({ ...cardForm, cvv: e.target.value })}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* 3. UPI ID */}
              {paymentMethod === 'upi_id' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div className="form-group">
                    <label className="form-label">Enter Your UPI ID</label>
                    <input
                      type="text"
                      className="form-input"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="yourname@okhdfcbank"
                    />
                    <span className="form-hint">
                      A collect request for ₹{tier.price.toLocaleString('en-IN')}/- will be sent to your UPI app.
                    </span>
                  </div>
                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    {['@okaxis', '@ybl', '@paytm', '@okicici'].map((suffix) => (
                      <button
                        key={suffix}
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => {
                          const base = upiId.split('@')[0] || 'user';
                          setUpiId(`${base}${suffix}`);
                        }}
                      >
                        {suffix}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 4. Netbanking */}
              {paymentMethod === 'netbanking' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <div>
                    <div className="form-label" style={{ marginBottom: 8 }}>
                      Popular Banks
                    </div>
                    <div className="grid-2" style={{ gap: 8 }}>
                      {BANKS.slice(0, 4).map((bank) => {
                        const active = selectedBank === bank.id;
                        return (
                          <button
                            key={bank.id}
                            type="button"
                            onClick={() => setSelectedBank(bank.id)}
                            className={`btn btn-sm ${active ? 'btn-primary' : 'btn-secondary'}`}
                            style={{ justifyContent: 'flex-start' }}
                          >
                            {bank.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Or Select Any Bank</label>
                    <select
                      className="form-select"
                      value={selectedBank}
                      onChange={(e) => setSelectedBank(e.target.value)}
                    >
                      {BANKS.map((bank) => (
                        <option key={bank.id} value={bank.id}>
                          {bank.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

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
                  ? 'Processing Payment...'
                  : `Pay ₹${tier.price.toLocaleString('en-IN')}/- & Publish`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
