import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, Globe, LayoutGrid, Sparkles } from 'lucide-react';
import { MOCK_BUSINESSES } from '../data/mockBusiness';
import { MOCK_TEMPLATES } from '../data/mockTemplates';
import { MOCK_THEMES } from '../data/mockThemes';
import { INDUSTRY_THEMES, ORDERED_INDUSTRY_KEYS } from '../themes/industryThemes';
import { formatPriceINR } from '../themes/templateFeatures';
import {
  buildGalleryRoute,
  buildPreviewRoute,
  buildPublicSiteRoute,
} from '../routes/templateRoutes';
import DeviceSwitcher from '../components/templates/DeviceSwitcher';
import WebsitePreviewFrame from '../components/templates/WebsitePreviewFrame';
import TemplateRenderer from '../templates/TemplateRenderer';

/**
 * Development-only playground for testing all 16 Industry × Template combinations
 * across Desktop, Tablet, and Mobile without requiring FastAPI or MySQL.
 */
export default function TemplatePlayground() {
  const [industry, setIndustry] = useState('hospital');
  const [templateKey, setTemplateKey] = useState('basic');
  const [device, setDevice] = useState('desktop');

  const activeBusiness = MOCK_BUSINESSES[industry];
  const activeTemplate =
    MOCK_TEMPLATES.find((t) => t.tier_name === templateKey) || MOCK_TEMPLATES[0];
  const activeTheme = MOCK_THEMES[industry];

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Development Playground Header */}
      <div className="border-b border-slate-200 bg-white px-4 py-4 shadow-sm sm:px-6">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                FICTIONAL DEMO
              </span>
              <span className="text-xs text-slate-500">
                4 industries · 4 designs
              </span>
            </div>
            <h1 className="mt-1 text-lg font-bold text-slate-900 sm:text-xl">
              Template studio
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to={buildGalleryRoute(activeBusiness.id, { demo: true, industry })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 sm:text-sm"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              Open Gallery
            </Link>
            <Link
              to={buildPreviewRoute(activeBusiness.id, templateKey, {
                demo: true,
                industry,
                device,
              })}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50 sm:text-sm"
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              Open Full Preview
            </Link>
            <Link
              to={buildPublicSiteRoute(activeBusiness.slug, {
                demo: true,
                template: templateKey,
              })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-slate-800 sm:text-sm"
            >
              <Globe className="h-4 w-4" aria-hidden="true" />
              Open sample site
            </Link>
          </div>
        </div>

        {/* Controls Bar */}
        <div className="mx-auto mt-4 flex max-w-[1600px] flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Industry:
            </span>
            {ORDERED_INDUSTRY_KEYS.map((key) => {
              const ind = INDUSTRY_THEMES[key];
              const active = industry === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setIndustry(key)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                  style={active ? { backgroundColor: ind.colors.primary } : undefined}
                >
                  {ind.shortName}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Template:
            </span>
            {MOCK_TEMPLATES.map((tpl) => {
              const active = templateKey === tpl.tier_name;
              return (
                <button
                  key={tpl.tier_name}
                  type="button"
                  onClick={() => setTemplateKey(tpl.tier_name)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {tpl.display_name} ({formatPriceINR(tpl.price)})
                </button>
              );
            })}
          </div>

          <DeviceSwitcher activeDevice={device} onChange={setDevice} />
        </div>
      </div>

      {/* Live Preview Frame */}
      <WebsitePreviewFrame
        device={device}
        title={`${activeBusiness.company_name} — ${activeTemplate.display_name}`}
      >
        <TemplateRenderer
          business={activeBusiness}
          template={activeTemplate}
          theme={activeTheme}
          mode="preview"
        />
      </WebsitePreviewFrame>
    </div>
  );
}
