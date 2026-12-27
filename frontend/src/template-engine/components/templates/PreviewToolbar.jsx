import React from 'react';
import { ArrowLeft, CheckCircle2, Maximize2, Minimize2 } from 'lucide-react';
import DeviceSwitcher from './DeviceSwitcher';
import { formatPriceINR } from '../../themes/templateFeatures';

export default function PreviewToolbar({
  companyName,
  templates = [],
  activeTemplate,
  activeDevice,
  isFullscreen,
  onBack,
  onSwitchTemplate,
  onSwitchDevice,
  onToggleFullscreen,
  onChooseTemplate,
}) {
  return (
    <div className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-md sm:px-6">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Templates
          </button>

          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-slate-900">{companyName}</p>
            <p className="truncate text-xs text-slate-500">
              {activeTemplate?.display_name} ({activeTemplate?.design_name}) —{' '}
              <span className="font-semibold text-slate-800">
                {formatPriceINR(activeTemplate?.price)}
              </span>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          <label className="sr-only" htmlFor="preview-template-select">
            Switch template tier
          </label>
          <select
            id="preview-template-select"
            value={activeTemplate?.tier_name || 'basic'}
            onChange={(e) => onSwitchTemplate(e.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 sm:text-sm"
          >
            {templates.map((tpl) => (
              <option key={tpl.tier_name} value={tpl.tier_name}>
                {tpl.display_name} ({formatPriceINR(tpl.price)})
              </option>
            ))}
          </select>

          <DeviceSwitcher activeDevice={activeDevice} onChange={onSwitchDevice} />

          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen preview' : 'Enter fullscreen preview'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-300 bg-white text-slate-700 transition hover:bg-slate-50"
          >
            {isFullscreen ? (
              <Minimize2 className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Maximize2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onChooseTemplate}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Choose This Template
          </button>
        </div>
      </div>
    </div>
  );
}
