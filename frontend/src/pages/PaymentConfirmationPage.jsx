import React, { useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Copy,
  Check,
  ExternalLink,
  LayoutDashboard,
  Edit3,
} from 'lucide-react';

function PaymentConfirmationPage() {
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [copied, setCopied] = useState(false);

  const state = location.state || {};
  const checkoutResult = state.checkoutResult || {};
  const website = state.website || checkoutResult.website || {};
  const template = state.template || {};

  const slug =
    checkoutResult.slug || website.slug || searchParams.get('slug') || '';
  const order = checkoutResult.order || {};
  const baseUrl = import.meta.env.VITE_APP_BASE_URL || window.location.origin;
  const fullLiveUrl = slug ? `${baseUrl}/site/${slug}` : '';

  const handleCopy = async () => {
    if (!fullLiveUrl) return;
    try {
      await navigator.clipboard.writeText(fullLiveUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <div className="py-14 px-4">
      <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm">
        <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 size={36} />
        </div>

        <h1 className="text-2xl font-extrabold text-slate-900 mb-2">
          Payment Confirmed &amp; Website Published!
        </h1>
        <p className="text-slate-600 text-sm mb-6">
          Your business website is now live at its unique public URL.
        </p>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left text-sm space-y-2.5 mb-5">
          {website.company_name && (
            <div className="flex justify-between">
              <span className="text-slate-500">Business</span>
              <span className="font-semibold text-slate-900">{website.company_name}</span>
            </div>
          )}
          {template.tier_name && (
            <div className="flex justify-between">
              <span className="text-slate-500">Template Tier</span>
              <span className="font-semibold text-slate-900">{template.tier_name}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-slate-500">Transaction Reference</span>
            <span className="font-semibold text-slate-900">
              {order.transaction_ref || 'MOCK-TXN-CONFIRMED'}
            </span>
          </div>
          {order.amount && (
            <div className="flex justify-between">
              <span className="text-slate-500">Amount Paid</span>
              <span className="font-semibold text-emerald-700">
                ₹{Number(order.amount).toLocaleString()}/-
              </span>
            </div>
          )}
        </div>

        {slug && (
          <div className="live-url-box mb-6">
            <span className="live-url-text">{fullLiveUrl}</span>
            <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check size={14} className="text-emerald-600" /> Copied!
                </>
              ) : (
                <>
                  <Copy size={14} /> Copy Link
                </>
              )}
            </button>
          </div>
        )}

        <div className="flex flex-wrap justify-center gap-3">
          {slug && (
            <a
              href={`/site/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <ExternalLink size={16} /> Open Live Website
            </a>
          )}
          {website.id && (
            <Link to={`/builder?id=${website.id}`} className="btn btn-secondary">
              <Edit3 size={16} /> Edit Details
            </Link>
          )}
          <Link to="/dashboard" className="btn btn-secondary">
            <LayoutDashboard size={16} /> Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PaymentConfirmationPage;
