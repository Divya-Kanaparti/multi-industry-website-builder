export function buildGalleryRoute(websiteId, { demo = false, industry = null } = {}) {
  const base = demo
    ? `/template-demo/gallery/${encodeURIComponent(websiteId)}`
    : `/dashboard/templates/${encodeURIComponent(websiteId)}`;
  return industry ? `${base}?industry=${encodeURIComponent(industry)}` : base;
}

export function buildPreviewRoute(
  websiteId,
  templateId,
  { demo = false, industry = null, device = null } = {}
) {
  const base = demo
    ? `/template-demo/preview/${encodeURIComponent(websiteId)}/${encodeURIComponent(templateId)}`
    : `/dashboard/preview/${encodeURIComponent(websiteId)}/${encodeURIComponent(templateId)}`;
  const params = new URLSearchParams();
  if (industry) params.set('industry', industry);
  if (device) params.set('device', device);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

export function buildCheckoutRoute(websiteId, templateId) {
  return `/dashboard/checkout/${encodeURIComponent(websiteId)}/${encodeURIComponent(templateId)}`;
}

export function buildPublicSiteRoute(slug, { demo = false, template = null } = {}) {
  const base = demo
    ? `/template-demo/public/${encodeURIComponent(slug)}`
    : `/site/${encodeURIComponent(slug)}`;
  return template ? `${base}?template=${encodeURIComponent(template)}` : base;
}
