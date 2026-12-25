export const TEMPLATE_TIERS = {
  basic: {
    id: 1,
    tierKey: 'basic',
    tierName: 'Basic',
    designName: 'Essential',
    price: 999,
    summary: 'Clean, trustworthy business presence with essential company, services, and contact sections.',
    features: {
      companyInfo: true,
      logo: true,
      tagline: true,
      about: true,
      services: true,
      contact: true,
      industryTheme: true,
      founder: false,
      statistics: false,
      maps: false,
      portfolio: false,
      gallery: false,
      reviews: false,
      enhancedHero: false,
      advancedStyling: false,
      premiumAnimations: false,
    },
    includedLabels: [
      'Responsive Navigation & Brand Header',
      'Industry-Tailored Hero & Theme',
      'About Company Section',
      'Services Showcase',
      'Contact Details & Social Links',
    ],
    excludedLabels: [
      'Founder Profile & Bio',
      'Business Statistics & Google Maps',
      'Portfolio, Gallery & Reviews',
      'Premium Motion & Signature Layout',
    ],
  },
  standard: {
    id: 2,
    tierKey: 'standard',
    tierName: 'Standard',
    designName: 'Elevate',
    price: 1999,
    summary: 'Split-screen modern layout adding leadership credibility, key metrics, and interactive Google Maps.',
    features: {
      companyInfo: true,
      logo: true,
      tagline: true,
      about: true,
      services: true,
      contact: true,
      industryTheme: true,
      founder: true,
      statistics: true,
      maps: true,
      portfolio: false,
      gallery: false,
      reviews: false,
      enhancedHero: false,
      advancedStyling: false,
      premiumAnimations: false,
    },
    includedLabels: [
      'Everything in Basic (Essential)',
      'Split-Screen Hero Composition',
      'Founder Photo & Biography',
      'Key Business Statistics Strip',
      'Interactive Google Maps Embed',
    ],
    excludedLabels: [
      'Portfolio / Case Studies',
      'Image Gallery with Lightbox',
      'Customer Testimonials & Ratings',
      'Premium Motion & Signature Layout',
    ],
  },
  professional: {
    id: 3,
    tierKey: 'professional',
    tierName: 'Professional',
    designName: 'Prestige',
    price: 2999,
    summary: 'Editorial-grade brand website with project portfolio, interactive lightbox gallery, and client reviews.',
    features: {
      companyInfo: true,
      logo: true,
      tagline: true,
      about: true,
      services: true,
      contact: true,
      industryTheme: true,
      founder: true,
      statistics: true,
      maps: true,
      portfolio: true,
      gallery: true,
      reviews: true,
      enhancedHero: false,
      advancedStyling: false,
      premiumAnimations: false,
    },
    includedLabels: [
      'Everything in Standard (Elevate)',
      'Editorial Layout & Alternating Bands',
      'Portfolio & Projects Showcase',
      'Interactive Photo Gallery & Lightbox',
      'Customer Testimonials & Star Ratings',
    ],
    excludedLabels: [
      'Immersive Signature Hero',
      'Framer Motion Reveals & Counters',
    ],
  },
  premium: {
    id: 4,
    tierKey: 'premium',
    tierName: 'Premium',
    designName: 'Signature',
    price: 3999,
    summary: 'Bespoke agency-level flagship website with immersive hero, animated counters, and refined motion.',
    features: {
      companyInfo: true,
      logo: true,
      tagline: true,
      about: true,
      services: true,
      contact: true,
      industryTheme: true,
      founder: true,
      statistics: true,
      maps: true,
      portfolio: true,
      gallery: true,
      reviews: true,
      enhancedHero: true,
      advancedStyling: true,
      premiumAnimations: true,
    },
    includedLabels: [
      'Everything in Professional (Prestige)',
      'Immersive Full-Bleed Signature Hero',
      'Animated Statistics Counters',
      'Framer Motion Staggered Reveals',
      'Back-to-Top & Luxury Hover Polish',
    ],
    excludedLabels: [],
  },
};

export const ORDERED_TEMPLATE_KEYS = ['basic', 'standard', 'professional', 'premium'];

export function normalizeTemplateKey(input) {
  if (!input) return null;
  const raw = String(input).trim().toLowerCase();
  if (raw === '1' || raw === 'basic' || raw === 'essential') return 'basic';
  if (raw === '2' || raw === 'standard' || raw === 'elevate') return 'standard';
  if (raw === '3' || raw === 'professional' || raw === 'prestige') return 'professional';
  if (raw === '4' || raw === 'premium' || raw === 'signature') return 'premium';
  return null;
}

export function getTemplateConfig(tierOrId) {
  const key = normalizeTemplateKey(tierOrId);
  return key ? TEMPLATE_TIERS[key] : null;
}

export function getTemplateFeatures(tierOrId) {
  const config = getTemplateConfig(tierOrId);
  return config ? config.features : null;
}

export function isFeatureEnabled(tierOrId, featureKey) {
  const features = getTemplateFeatures(tierOrId);
  if (!features) return false;
  return Boolean(features[featureKey]);
}

export function formatPriceINR(amount) {
  const numeric = Number(amount);
  if (!Number.isFinite(numeric)) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(numeric);
}
