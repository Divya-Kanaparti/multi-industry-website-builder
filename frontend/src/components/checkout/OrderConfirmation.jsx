import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Copy, Check, ExternalLink, LayoutDashboard } from 'lucide-react';

function OrderConfirmation({ checkoutResult, onClose }) {
  const [copied, setCopied] = useState(false);

  const slug = checkoutResult?.slug || checkoutResult?.website?.slug;
  const order = checkoutResult?.order || {};
  const baseUrl = import.meta.env.VITE_APP_BASE_URL || window.location.origin;
  const fullLiveUrl = `${baseUrl}/site/${slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullLiveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <div style={{ textAlign: 'center', padding: '10px 4px' }}>
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: '50%',
          background: 'var(--success-soft)',
          color: 'var(--success)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          margin: '0 auto 14px',
        }}
      >
        <CheckCircle2 size={34} />
      </div>

      <h2 style={{ margin: '0 0 6px' }}>Payment Successful &amp; Website Live!</h2>
      <p style={{ margin: '0 0 20px', color: 'var(--text-muted)', fontSize: '0.94rem' }}>
        Your custom website has been published and is now publicly accessible.
      </p>

      <div
        style={{
          background: 'var(--surface-subtle)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-md)',
          padding: 16,
          textAlign: 'left',
          marginBottom: 18,
          fontSize: '0.9rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ color: 'var(--text-muted)' }}>Transaction Ref:</span>
          <strong>{order.transaction_ref || 'MOCK-TXN-VERIFIED'}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span style={{ color: 'var(--text-muted)' }}>Amount Paid:</span>
          <strong>₹{Number(order.amount || 0).toLocaleString()}/-</strong>
        </div>
      </div>

      <div className="live-url-box" style={{ marginBottom: 22 }}>
        <span className="live-url-text">{fullLiveUrl}</span>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
          {copied ? (
            <>
              <Check size={14} color="var(--success)" /> Copied!
            </>
          ) : (
            <>
              <Copy size={14} /> Copy Link
            </>
          )}
        </button>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
        <a
          href={`/site/${slug}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary"
        >
          <ExternalLink size={16} /> Open Live Website
        </a>
        <Link to="/dashboard" className="btn btn-secondary" onClick={onClose}>
          <LayoutDashboard size={16} /> Go to Dashboard
        </Link>
      </div>
    </div>
  );
}

export default OrderConfirmation;
