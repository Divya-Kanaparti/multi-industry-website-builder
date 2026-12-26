import WebsitePreviewFrame from './WebsitePreviewFrame';
import React from 'react';
import { Check, Eye, Lock, Sparkles } from 'lucide-react';
import TemplateRenderer from '../../templates/TemplateRenderer';
import { formatPriceINR } from '../../themes/templateFeatures';

export default function TemplateCard({
  template,
  business,
  theme,
  isSelected = false,
  onPreview,
  onSelect,
}) {
  const tierKey = template.tier_name;
  const priceLabel = formatPriceINR(template.price);

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-2xl border bg-white transition duration-200 hover:-translate-y-0.5 hover:shadow-xl ${
        isSelected ? 'border-indigo-600 ring-2 ring-indigo-600/20' : 'border-slate-200'
      }`}
    >
      {/* Miniature live-rendered website thumbnail */}
      <div className="relative w-full overflow-hidden border-b border-slate-200 bg-slate-100">
        <WebsitePreviewFrame thumbnail title={template.display_name}>
          <TemplateRenderer business={business} template={template} theme={theme} mode="thumbnail" />
        </WebsitePreviewFrame>
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-950/35 to-transparent" />

        <div className="absolute left-3 bottom-3 flex items-center gap-2">
          <span className="rounded-full bg-slate-900/85 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            {template.display_name} · {template.design_name}
          </span>
          {tierKey === 'premium' ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500 px-2.5 py-1 text-xs font-semibold text-slate-950">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Signature
            </span>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-slate-900">
              {template.display_name}
              <span className="ml-2 text-sm font-medium text-slate-500">
                ({template.design_name})
              </span>
            </h3>
          </div>
          <div className="text-right">
            <span className="text-2xl font-extrabold text-slate-900">{priceLabel}</span>
          </div>
        </div>

        <p className="mt-2 text-sm leading-relaxed text-slate-600">{template.summary}</p>

        <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
          {template.included_labels.map((label) => (
            <div key={label} className="flex items-start gap-2.5 text-sm text-slate-700">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{label}</span>
            </div>
          ))}
          {template.excluded_labels?.slice(0, 2).map((label) => (
            <div key={label} className="flex items-start gap-2.5 text-sm text-slate-400">
              <Lock className="mt-0.5 h-4 w-4 shrink-0 text-slate-300" aria-hidden="true" />
              <span className="line-through">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          <button
            type="button"
            onClick={() => onPreview(template)}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition hover:bg-slate-50"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            Preview
          </button>
          <button
            type="button"
            onClick={() => onSelect(template)}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Select Template
          </button>
        </div>
      </div>
    </article>
  );
}
