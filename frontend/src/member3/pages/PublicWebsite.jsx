import React, { useCallback, useEffect, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import TemplateRenderer from '../templates/TemplateRenderer';
import WebsiteSkeleton from '../components/templates/WebsiteSkeleton';
import TemplateError from '../components/templates/TemplateError';
import { getPublishedWebsite } from '../api/templateApi';

export default function PublicWebsite({ demoMode = false }) {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const mockTemplate = demoMode ? searchParams.get('template') || 'premium' : undefined;

  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadTick, setReloadTick] = useState(0);

  const retry = useCallback(() => {
    setReloadTick((t) => t + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    async function loadSite() {
      setLoading(true);
      setError(null);
      try {
        const data = await getPublishedWebsite(slug, {
          signal: controller.signal,
          mockTemplate,
        });
        if (!active) return;
        setPayload(data);
      } catch (err) {
        if (!active || axios.isCancel(err) || err.name === 'CanceledError') return;
        setError(err);
      } finally {
        if (active) setLoading(false);
      }
    }

    loadSite();
    return () => {
      active = false;
      controller.abort();
    };
  }, [slug, mockTemplate, reloadTick]);

  // Update document title and meta description for published site, restoring on unmount
  useEffect(() => {
    if (!payload?.business) return undefined;
    const prevTitle = document.title;
    const metaEl = document.querySelector('meta[name="description"]');
    const prevDesc = metaEl?.getAttribute('content') || '';

    const biz = payload.business;
    document.title = biz.tagline
      ? `${biz.company_name} — ${biz.tagline}`
      : biz.company_name;

    if (metaEl && (biz.about_company || biz.tagline)) {
      metaEl.setAttribute('content', (biz.about_company || biz.tagline).slice(0, 155));
    }

    return () => {
      document.title = prevTitle;
      if (metaEl) metaEl.setAttribute('content', prevDesc);
    };
  }, [payload]);

  if (loading) {
    return <WebsiteSkeleton label="Loading published website..." />;
  }

  if (error) {
    const isNotFound = error.code === 'NOT_FOUND' || error.status === 404;
    const isUnpublished = error.code === 'UNPUBLISHED' || error.status === 403;

    return (
      <TemplateError
        title={
          isNotFound
            ? 'Website Not Found'
            : isUnpublished
              ? 'Website Not Published'
              : 'Unable to Load Website'
        }
        message={error.message}
        onRetry={isNotFound || isUnpublished ? null : retry}
      />
    );
  }

  if (!payload?.business || !payload?.template) {
    return (
      <TemplateError
        title="Invalid Website Configuration"
        message="This published website is missing required template or business configuration."
        onRetry={retry}
      />
    );
  }

  return (
    <TemplateRenderer
      business={payload.business}
      template={payload.template}
      theme={payload.theme}
      mode="public"
    />
  );
}
