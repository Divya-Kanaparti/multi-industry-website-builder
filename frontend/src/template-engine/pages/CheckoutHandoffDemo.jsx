import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, CreditCard } from 'lucide-react';
import { formatPriceINR, getTemplateConfig } from '../themes/templateFeatures';

/**
 * Demonstration-only handoff view representing Member 2's checkout route.
 * Do not copy this file into production; Member 2 implements the real checkout page.
 */
export default function CheckoutHandoffDemo() {
  const { websiteId, templateId } = useParams();
  const navigate = useNavigate();
  const templateConfig = getTemplateConfig(templateId);

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>

        <span className="mt-4 inline-block rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          Member 3 → Member 2 Checkout Handoff (Demo)
        </span>

        <h1 className="mt-3 text-2xl font-bold text-slate-900">
          Ready for Checkout Module
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Template selection completed. In the integrated application, this route renders
          Member 2&apos;s pricing confirmation and simulated payment flow.
        </p>

        <div className="mt-6 space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2 break-all">
            <span className="text-slate-500">Target Route</span>
            <code className="font-mono font-semibold text-slate-900">
              /dashboard/checkout/{websiteId}/{templateId}
            </code>
          </div>
          <div className="flex flex-wrap justify-between gap-2 break-all">
            <span className="text-slate-500">Website ID</span>
            <span className="font-semibold text-slate-900">{websiteId}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 break-all">
            <span className="text-slate-500">Template ID / Tier</span>
            <span className="font-semibold text-slate-900">
              {templateConfig
                ? `${templateConfig.tierName} (${templateConfig.designName})`
                : templateId}
            </span>
          </div>
          {templateConfig ? (
            <div className="flex justify-between border-t border-slate-200 pt-2">
              <span className="text-slate-500">Tier Price</span>
              <span className="font-bold text-slate-900">
                {formatPriceINR(templateConfig.price)}
              </span>
            </div>
          ) : null}
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back
          </button>
          <button
            type="button"
            onClick={() => navigate('/template-demo')}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <CreditCard className="h-4 w-4" aria-hidden="true" />
            Return to Member 3 Playground
          </button>
        </div>
      </div>
    </div>
  );
}
