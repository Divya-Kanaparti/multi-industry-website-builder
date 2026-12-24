import { normalizeIndustryKey } from '../themes/industryThemes';
import {
  safeText,
  safeNumber,
  sanitizeExternalUrl,
  sanitizePhoneHref,
  sanitizeEmailHref,
  sanitizeWhatsAppHref,
  normalizeRating,
} from './websiteHelpers';

/**
 * Normalizes raw business payloads (from FastAPI backend or mock data) into a safe,
 * predictable structure for all template components.
 */
export function normalizeBusinessData(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const industry = normalizeIndustryKey(raw.industry || raw.industry_key);
  const isDemo = Boolean(raw.is_demo);

  const services = Array.isArray(raw.services)
    ? raw.services
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const title = safeText(item.title || item.name);
          const description = safeText(item.description || item.summary);
          if (!title) return null;
          return {
            id: item.id ?? `service-${idx}`,
            title,
            description,
            icon: safeText(item.icon),
          };
        })
        .filter(Boolean)
    : [];

  const portfolio = Array.isArray(raw.portfolio)
    ? raw.portfolio
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const title = safeText(item.title || item.name);
          if (!title) return null;
          return {
            id: item.id ?? `portfolio-${idx}`,
            title,
            description: safeText(item.description),
            category: safeText(item.category),
            imageUrl: sanitizeExternalUrl(item.image_url || item.imageUrl),
            projectUrl: sanitizeExternalUrl(item.project_url || item.projectUrl),
          };
        })
        .filter(Boolean)
    : [];

  const gallery = Array.isArray(raw.gallery)
    ? raw.gallery
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const imageUrl = sanitizeExternalUrl(item.image_url || item.imageUrl || item.url);
          if (!imageUrl) return null;
          return {
            id: item.id ?? `gallery-${idx}`,
            imageUrl,
            alt: safeText(item.alt || item.caption, `Gallery image ${idx + 1}`),
            caption: safeText(item.caption),
          };
        })
        .filter(Boolean)
    : [];

  const reviews = Array.isArray(raw.reviews)
    ? raw.reviews
        .map((item, idx) => {
          if (!item || typeof item !== 'object') return null;
          const clientName = safeText(item.client_name || item.clientName || item.name);
          const reviewText = safeText(item.review_text || item.reviewText || item.comment);
          if (!clientName || !reviewText) return null;
          return {
            id: item.id ?? `review-${idx}`,
            clientName,
            designation: safeText(item.designation || item.role),
            rating: normalizeRating(item.rating),
            reviewText,
          };
        })
        .filter(Boolean)
    : [];

  const extraStats = Array.isArray(raw.extra_stats)
    ? raw.extra_stats
        .map((stat, idx) => {
          if (!stat || typeof stat !== 'object') return null;
          const label = safeText(stat.label);
          const value = safeNumber(stat.value);
          if (!label || value === null) return null;
          return {
            id: stat.id ?? `stat-${idx}`,
            label,
            value,
            suffix: safeText(stat.suffix),
          };
        })
        .filter(Boolean)
    : [];

  const rawSocial = raw.social_links && typeof raw.social_links === 'object' ? raw.social_links : {};
  const socialLinks = {
    facebook: sanitizeExternalUrl(rawSocial.facebook),
    instagram: sanitizeExternalUrl(rawSocial.instagram),
    linkedin: sanitizeExternalUrl(rawSocial.linkedin),
    youtube: sanitizeExternalUrl(rawSocial.youtube),
    twitter: sanitizeExternalUrl(rawSocial.twitter || rawSocial.x),
  };

  return {
    id: raw.id ?? null,
    slug: safeText(raw.slug),
    isDemo,
    companyName: safeText(raw.company_name || raw.companyName, 'Untitled Business'),
    tagline: safeText(raw.tagline),
    industry,
    rawIndustry: safeText(raw.industry || raw.industry_key),
    aboutCompany: safeText(raw.about_company || raw.aboutCompany),
    logoUrl: sanitizeExternalUrl(raw.logo_url || raw.logoUrl),
    heroImageUrl: sanitizeExternalUrl(raw.hero_image_url || raw.heroImageUrl),
    aboutImageUrl: sanitizeExternalUrl(raw.about_image_url || raw.aboutImageUrl),
    founder: {
      name: safeText(raw.founder_name || raw.founderName),
      designation: safeText(raw.founder_designation || raw.founderDesignation),
      photoUrl: sanitizeExternalUrl(raw.founder_photo_url || raw.founderPhotoUrl),
      bio: safeText(raw.founder_bio || raw.founderBio),
    },
    stats: {
      totalProjects: safeNumber(raw.total_projects),
      totalClients: safeNumber(raw.total_clients),
      yearsExperience: safeNumber(raw.years_experience),
      extraStats,
    },
    services,
    portfolio,
    gallery,
    reviews,
    contact: {
      phone: safeText(raw.phone),
      phoneHref: sanitizePhoneHref(raw.phone),
      email: safeText(raw.business_email || raw.email),
      emailHref: sanitizeEmailHref(raw.business_email || raw.email),
      address: safeText(raw.business_address || raw.address),
      whatsapp: safeText(raw.whatsapp),
      whatsappHref: sanitizeWhatsAppHref(raw.whatsapp),
      googleMapUrl: safeText(raw.google_map_url || raw.googleMapUrl),
      socialLinks,
    },
  };
}
