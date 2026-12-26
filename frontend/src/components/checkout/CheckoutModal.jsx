import React, { useState } from 'react';
import { X, CreditCard, Smartphone, ShieldCheck, AlertCircle } from 'lucide-react';
import { orderService } from '../../services/orderService';
import OrderConfirmation from './OrderConfirmation';

function CheckoutModal({ website, template, theme, onClose }) {
  const [paymentMethod, setPaymentMethod] = useState('mock_upi');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [checkoutResult, setCheckoutResult] = useState(null);

  if (!website || !template) return null;

  const handlePay = async () => {
    setError('');
    setProcessing(true);
    try {
      const result = await orderService.checkout({
        websiteId: website.id,
        templateId: template.id,
        paymentMethod,
      });
      setCheckoutResult(result);
    } catch (err) {
      setError(
        err.response?.data?.detail || 'Payment could not be completed. Please try again.'
      );
    } finally {
      setProcessing(false);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <strong style={{ fontSize: '1.08rem' }}>
            {checkoutResult ? 'Order Confirmation' : 'Simulated Checkout (Sandbox)'}
          </strong>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <div className="modal-body">
          {checkoutResult ? (
            <OrderConfirmation checkoutResult={checkoutResult} onClose={onClose} />
          ) : (
            <div>
              {error && (
                <div className="alert alert-error">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>{error}</span>
                </div>
              )}

              {/* Order Summary */}
              <div
                style={{
                  background: 'var(--surface-subtle)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 16,
                  marginBottom: 20,
                }}
              >
                <div style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-light)', marginBottom: 10 }}>
                  Order Summary
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.94rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Business Name</span>
                  <strong>{website.company_name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, fontSize: '0.94rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Industry Theme</span>
                  <strong>{theme.display_name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 12, fontSize: '0.94rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Template Tier</span>
                  <strong>{template.tier_name}</strong>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-strong)',
                    fontSize: '1.1rem',
                  }}
                >
                  <strong>Total Payable</strong>
                  <strong style={{ color: 'var(--primary)' }}>
                    ₹{Number(template.price).toLocaleString()}/-
                  </strong>
                </div>
              </div>

              {/* Sandbox Payment Options */}
              <div style={{ marginBottom: 20 }}>
                <label className="form-label" style={{ display: 'block', marginBottom: 10 }}>
                  Select Test Payment Method
                </label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                  <button
                    type="button"
                    className={`btn ${paymentMethod === 'mock_upi' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setPaymentMethod('mock_upi')}
                  >
                    <Smartphone size={16} /> Mock UPI
                  </button>
                  <button
                    type="button"
                    className={`btn ${paymentMethod === 'mock_card' ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => setPaymentMethod('mock_card')}
                  >
                    <CreditCard size={16} /> Test Card
                  </button>
                </div>
                <p className="form-hint" style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={15} color="var(--success)" />
                  Sandbox mode: No real money is charged.
                </p>
              </div>

              <button
                type="button"
                className="btn btn-success btn-lg"
                style={{ width: '100%' }}
                disabled={processing}
                onClick={handlePay}
              >
                {processing
                  ? 'Processing Payment & Publishing...'
                  : `Pay ₹${Number(template.price).toLocaleString()}/- & Publish`}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default CheckoutModal;
