import {
  Stethoscope,
  HeartPulse,
  ShieldCheck,
  Activity,
  Code2,
  Cloud,
  Cpu,
  Terminal,
  Home,
  KeyRound,
  Building2,
  MapPin,
  UtensilsCrossed,
  ChefHat,
  Flame,
  Star,
} from 'lucide-react';

export const INDUSTRY_THEMES = {
  hospital: {
    industry_key: 'hospital',
    display_name: 'Hospital / Healthcare',
    primary_color: '#0284c7',
    secondary_color: '#0c4a6e',
    accent_color: '#10b981',
    bg_color: '#f8fafc',
    soft_color: '#e0f2fe',
    font_style: "'Plus Jakarta Sans', sans-serif",
    heading_font: "'Plus Jakarta Sans', sans-serif",
    hero_badge: 'Trusted Medical & Healthcare Center',
    projects_label: 'Procedures & Programs',
    clients_label: 'Patients Served',
    icons: [Stethoscope, HeartPulse, ShieldCheck, Activity],
    PrimaryIcon: Stethoscope,
  },
  it_software: {
    industry_key: 'it_software',
    display_name: 'IT & Software',
    primary_color: '#4f46e5',
    secondary_color: '#0f172a',
    accent_color: '#06b6d4',
    bg_color: '#f8fafc',
    soft_color: '#eef2ff',
    font_style: "'Inter', sans-serif",
    heading_font: "'Space Grotesk', sans-serif",
    hero_badge: 'Enterprise Technology & Cloud Solutions',
    projects_label: 'Projects Delivered',
    clients_label: 'Global Clients',
    icons: [Code2, Cloud, Cpu, Terminal],
    PrimaryIcon: Code2,
  },
  real_estate: {
    industry_key: 'real_estate',
    display_name: 'Real Estate',
    primary_color: '#b45309',
    secondary_color: '#1e293b',
    accent_color: '#d97706',
    bg_color: '#fffdf9',
    soft_color: '#fef3c7',
    font_style: "'Lato', sans-serif",
    heading_font: "'Playfair Display', serif",
    hero_badge: 'Premier Properties & Developments',
    projects_label: 'Properties & Developments',
    clients_label: 'Happy Homeowners',
    icons: [Home, KeyRound, Building2, MapPin],
    PrimaryIcon: Building2,
  },
  restaurant: {
    industry_key: 'restaurant',
    display_name: 'Restaurant',
    primary_color: '#b91c1c',
    secondary_color: '#291512',
    accent_color: '#f59e0b',
    bg_color: '#fffaf7',
    soft_color: '#fee2e2',
    font_style: "'DM Sans', sans-serif",
    heading_font: "'Cormorant Garamond', serif",
    hero_badge: 'Authentic Culinary Experience',
    projects_label: 'Signature Dishes & Events',
    clients_label: 'Guests Served',
    icons: [UtensilsCrossed, ChefHat, Flame, Star],
    PrimaryIcon: UtensilsCrossed,
  },
};

export const FIXED_TEMPLATES = [
  {
    id: 1,
    tier_name: 'Basic',
    price: 999,
    included_features: [
      'Company Info, Logo, Tagline & About Section',
      'Services Offered & Contact Details Footer',
      'Industry-Specific Theme (Colors, Icons, Hero Style)',
    ],
  },
  {
    id: 2,
    tier_name: 'Standard',
    price: 1999,
    included_features: [
      'Company Info, Logo, Tagline & About Section',
      'Services Offered & Contact Details Footer',
      'Industry-Specific Theme (Colors, Icons, Hero Style)',
      'Founder Photo & About the Founder Profile',
      'Stats Counters (Total Projects / Total Clients)',
      'Live Free Google Map Embed Preview',
    ],
  },
  {
    id: 3,
    tier_name: 'Professional',
    price: 2999,
    included_features: [
      'Company Info, Logo, Tagline & About Section',
      'Services Offered & Contact Details Footer',
      'Industry-Specific Theme (Colors, Icons, Hero Style)',
      'Founder Photo & About the Founder Profile',
      'Stats Counters (Total Projects / Total Clients)',
      'Live Free Google Map Embed Preview',
      'Portfolio / Projects Showcase Section',
      'Image Gallery Grid & Client Reviews / Testimonials',
    ],
  },
  {
    id: 4,
    tier_name: 'Premium',
    price: 3999,
    included_features: [
      'Company Info, Logo, Tagline & About Section',
      'Services Offered & Contact Details Footer',
      'Industry-Specific Theme (Colors, Icons, Hero Style)',
      'Founder Photo & About the Founder Profile',
      'Stats Counters (Total Projects / Total Clients)',
      'Live Free Google Map Embed Preview',
      'Portfolio / Projects Showcase Section',
      'Image Gallery Grid & Client Reviews / Testimonials',
      'Enhanced Hero Layout, Visual Polish & Smooth Animations',
    ],
  },
];

export const ALL_CAPABILITIES = [
  'Company Info, Logo, Tagline & About Section',
  'Services Offered & Contact Details Footer',
  'Industry-Specific Theme (Colors, Icons, Hero Style)',
  'Founder Photo & About the Founder Profile',
  'Stats Counters (Total Projects / Total Clients)',
  'Live Free Google Map Embed Preview',
  'Portfolio / Projects Showcase Section',
  'Image Gallery Grid & Client Reviews / Testimonials',
  'Enhanced Hero Layout, Visual Polish & Smooth Animations',
];

export function getIndustryDisplayName(industryKey) {
  return INDUSTRY_THEMES[industryKey]?.display_name || industryKey || 'Business';
}

export function getIndustryThemeConfig(industryKey, apiThemeData = null) {
  const base = INDUSTRY_THEMES[industryKey] || INDUSTRY_THEMES.hospital;
  return {
    ...base,
    primary_color: apiThemeData?.primary_color || base.primary_color,
    secondary_color: apiThemeData?.secondary_color || base.secondary_color,
    accent_color: apiThemeData?.accent_color || base.accent_color,
    font_style: apiThemeData?.font_style || base.font_style,
    banner_image_url: apiThemeData?.banner_image_url || null,
  };
}

export function getThemeCssVars(theme) {
  return {
    '--theme-primary': theme.primary_color,
    '--theme-secondary': theme.secondary_color,
    '--theme-accent': theme.accent_color,
    '--theme-bg': theme.bg_color,
    '--theme-soft': theme.soft_color,
    '--theme-font': theme.font_style,
    '--theme-heading-font': theme.heading_font,
  };
}
