import React, { useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import PreviewToolbar from '../components/templates/PreviewToolbar';
import WebsitePreviewFrame from '../components/templates/WebsitePreviewFrame';
import WebsiteSkeleton from '../components/templates/WebsiteSkeleton';
import TemplateError from '../components/templates/TemplateError';
import TemplateRenderer from '../templates/TemplateRenderer';
import { useTemplateData } from '../hooks/useTemplateData';
import { normalizeTemplateKey } from '../themes/templateFeatures';
import {
  buildCheckoutRoute,
  buildGalleryRoute,
  buildPreviewRoute,
} from '../routes/templateRoutes';

export default function TemplatePreview({ demoMode = false }) {
  const { websiteId = '101', templateId = 'basic' } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const industryOverride = demoMode ? searchParams.get('industry') : null;
  const initialDevice = searchParams.get('device') || 'desktop';

  const [activeDevice, setActiveDevice] = useState(
    ['desktop', 'tablet', 'mobile'].includes(initialDevice) ? initialDevice : 'desktop'
  );
  const [isFullscreen, setIsFullscreen] = useState(false);

  const { business, templates, theme, loading, error, reload } = useTemplateData(websiteId, {
    industryOverride,
  });

  const activeTemplateKey = normalizeTemplateKey(templateId);

  const activeTemplate = useMemo(
    () =>
      templates.find((t) => String(t.id) === templateId) ||
      (!/^\d+$/.test(templateId) && templates.find((t) => t.tier_name === activeTemplateKey)),
    [templates, activeTemplateKey, templateId]
  );

  React.useEffect(() => {
    const sync = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);

  const handleToggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current?.requestFullscreen) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement && document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      } else {
        setIsFullscreen((prev) => !prev);
      }
    } catch {
      setIsFullscreen((prev) => !prev);
    }
  };

  if (loading) {
    return <WebsiteSkeleton label="Preparing live website preview..." />;
  }

  if (error || !business || !activeTemplate) {
    return (
      <TemplateError
        title="Unable to Load Live Preview"
        message={error?.message || 'This template is unavailable. Choose a different design.'}
        onRetry={reload}
        onBack={() =>
          navigate(buildGalleryRoute(websiteId, { demo: demoMode, industry: industryOverride }))
        }
        backLabel="Back to Templates"
      />
    );
  }

  return (
    <div
      ref={containerRef}
      className={`min-h-screen bg-slate-100 ${isFullscreen ? 'fixed inset-0 z-50 overflow-auto' : ''}`}
    >
      <PreviewToolbar
        companyName={business.company_name}
        templates={templates}
        activeTemplate={activeTemplate}
        activeDevice={activeDevice}
        isFullscreen={isFullscreen}
        onBack={() =>
          navigate(buildGalleryRoute(websiteId, { demo: demoMode, industry: industryOverride }))
        }
        onSwitchTemplate={(nextTier) =>
          navigate(
            buildPreviewRoute(websiteId, nextTier, {
              demo: demoMode,
              industry: industryOverride,
              device: activeDevice,
            }),
            { replace: true }
          )
        }
        onSwitchDevice={setActiveDevice}
        onToggleFullscreen={handleToggleFullscreen}
        onChooseTemplate={() =>
          navigate(buildCheckoutRoute(websiteId, activeTemplate?.id || activeTemplateKey))
        }
      />

      <WebsitePreviewFrame
        device={activeDevice}
        title={`${business.company_name} — ${activeTemplate?.display_name || 'Website'} Preview`}
      >
        <TemplateRenderer
          business={business}
          template={activeTemplate || activeTemplateKey}
          theme={theme}
          mode="preview"
        />
      </WebsitePreviewFrame>
    </div>
  );
}
