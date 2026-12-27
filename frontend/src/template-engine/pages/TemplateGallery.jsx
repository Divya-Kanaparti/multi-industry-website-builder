import React from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Building2, Layers, Sparkles } from 'lucide-react';
import TemplateCard from '../components/templates/TemplateCard';
import WebsiteSkeleton from '../components/templates/WebsiteSkeleton';
import TemplateError from '../components/templates/TemplateError';
import { useTemplateData } from '../hooks/useTemplateData';
import { resolveThemeConfig } from '../themes/themeUtils';
import {
  buildCheckoutRoute,
  buildPreviewRoute,
} from '../routes/templateRoutes';

export default function TemplateGallery({ demoMode = false }) {
  const { websiteId = '101' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const industryOverride = demoMode ? searchParams.get('industry') : null;
  const { business, templates, theme, loading, error, reload } = useTemplateData(websiteId, {
    industryOverride,
  });

  if (loading) {
    return <WebsiteSkeleton label="Loading template gallery..." />;
  }

  if (error || !business) {
    return (
      <TemplateError
        title="Unable to Load Templates"
        message={error?.message || 'We could not load your business profile for template selection.'}
        onRetry={reload}
        onBack={() => navigate(-1)}
      />
    );
  }

  const resolvedTheme = resolveThemeConfig(
    industryOverride || business.industry || business.industry_key,
    theme
  );

  if (!resolvedTheme.valid) {
    return (
      <TemplateError
        title="Unsupported Industry Selected"
        message={resolvedTheme.error}
        onBack={() => navigate(-1)}
      />
    );
  }

  const handlePreview = (tpl) => {
    navigate(
      buildPreviewRoute(websiteId, tpl.tier_name, {
        demo: demoMode,
        industry: industryOverride,
      })
    );
  };

  const handleSelect = (tpl) => {
    navigate(buildCheckoutRoute(websiteId, tpl.id || tpl.tier_name));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Progress & Context Header */}
        <div className="mb-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                <Layers className="h-4 w-4" aria-hidden="true" />
                <span>Step 2 of 3 · Template Selection</span>
              </div>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Choose Your Website Design
              </h1>
              <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
                Preview your business in four professionally designed website styles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5">
                <Building2 className="h-4 w-4 text-slate-500" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Business
                  </p>
                  <p className="text-sm font-bold text-slate-900">{business.company_name}</p>
                </div>
              </div>

              <div
                className="inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-white"
                style={{ backgroundColor: resolvedTheme.theme.colors.primary }}
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <div className="text-left">
                  <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
                    Industry Theme
                  </p>
                  <p className="text-sm font-bold">{resolvedTheme.theme.name}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Website Template Cards */}
        <div className="grid gap-7 md:grid-cols-2">
          {templates.map((tpl) => (
            <TemplateCard
              key={tpl.id || tpl.tier_name}
              template={tpl}
              business={business}
              theme={resolvedTheme.theme}
              onPreview={handlePreview}
              onSelect={handleSelect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
