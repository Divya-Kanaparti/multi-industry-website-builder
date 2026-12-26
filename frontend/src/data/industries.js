// export const INDUSTRIES = [
//   {
//     key: 'hospital',
//     label: 'Hospital / Healthcare',
//     primaryColor: '#0284c7',
//     secondaryColor: '#0f172a',
//     accentColor: '#10b981',
//     softBg: '#f0f9ff',
//     heroGradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #0d9488 100%)',
//     fontStyle: "'Plus Jakarta Sans', sans-serif",
//     badgeText: 'Trusted Medical & Patient Care',
//     ctaText: 'Book an Appointment',
//     servicesHeading: 'Clinical Specialties & Services',
//     projectsHeading: 'Medical Facilities & Programs',
//     iconName: 'HeartPulse',
//   },
//   {
//     key: 'it_software',
//     label: 'IT & Software',
//     primaryColor: '#4f46e5',
//     secondaryColor: '#09090b',
//     accentColor: '#06b6d4',
//     softBg: '#eef2ff',
//     heroGradient: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #0891b2 100%)',
//     fontStyle: "'Inter', sans-serif",
//     badgeText: 'Enterprise Technology Partner',
//     ctaText: 'Start a Project',
//     servicesHeading: 'Engineering & Cloud Capabilities',
//     projectsHeading: 'Shipped Products & Case Studies',
//     iconName: 'Code2',
//   },
//   {
//     key: 'real_estate',
//     label: 'Real Estate',
//     primaryColor: '#b45309',
//     secondaryColor: '#1c1917',
//     accentColor: '#d97706',
//     softBg: '#fffbeb',
//     heroGradient: 'linear-gradient(135deg, #292524 0%, #78350f 55%, #b45309 100%)',
//     fontStyle: "'Playfair Display', Georgia, serif",
//     badgeText: 'Signature Properties & Developments',
//     ctaText: 'Schedule a Viewing',
//     servicesHeading: 'Advisory & Property Services',
//     projectsHeading: 'Featured Developments & Listings',
//     iconName: 'Building2',
//   },
//   {
//     key: 'restaurant',
//     label: 'Restaurant & Hospitality',
//     primaryColor: '#dc2626',
//     secondaryColor: '#18181b',
//     accentColor: '#f59e0b',
//     softBg: '#fef2f2',
//     heroGradient: 'linear-gradient(135deg, #450a0a 0%, #b91c1c 55%, #d97706 100%)',
//     fontStyle: "'Playfair Display', Georgia, serif",
//     badgeText: 'Crafted Dining & Culinary Experience',
//     ctaText: 'Reserve a Table',
//     servicesHeading: 'Signature Menu & Dining',
//     projectsHeading: 'Chef Specials & Events',
//     iconName: 'UtensilsCrossed',
//   },
//   {
//     key: 'education',
//     label: 'Education & Training',
//     primaryColor: '#7c3aed',
//     secondaryColor: '#1e1b4b',
//     accentColor: '#ec4899',
//     softBg: '#f5f3ff',
//     heroGradient: 'linear-gradient(135deg, #3b0764 0%, #6d28d9 55%, #db2777 100%)',
//     fontStyle: "'Plus Jakarta Sans', sans-serif",
//     badgeText: 'Empowering Learners & Careers',
//     ctaText: 'Explore Programs',
//     servicesHeading: 'Courses & Academic Programs',
//     projectsHeading: 'Campus Initiatives & Outcomes',
//     iconName: 'GraduationCap',
//   },
// ];

// export function getIndustryTheme(industryKey) {
//   return INDUSTRIES.find((i) => i.key === industryKey) || INDUSTRIES[0];
// }

// export const TEMPLATE_TIERS = [
//   {
//     id: 'basic',
//     tierName: 'Basic',
//     price: 999,
//     tagline: 'Clean essential presence to get your business online fast.',
//     includedFeatures: [
//       'Company Info, Logo, Tagline & About Section',
//       'Services Offered & Contact Details Footer',
//       'Industry-Specific Theme (Colors, Icons, Hero Style)',
//     ],
//     capabilities: {
//       companyInfo: true,
//       servicesAndContact: true,
//       industryTheme: true,
//       founderProfile: false,
//       statsCounters: false,
//       googleMap: false,
//       portfolio: false,
//       galleryAndReviews: false,
//       enhancedHeroAnimations: false,
//     },
//   },
//   {
//     id: 'standard',
//     tierName: 'Standard',
//     price: 1999,
//     tagline: 'Build trust with leadership bio, live stats & Google Map.',
//     includedFeatures: [
//       'Everything in Basic',
//       'Founder Photo & About the Founder Profile',
//       'Stats Counters (Total Projects / Total Clients)',
//       'Live Free Google Map Embed Preview',
//     ],
//     capabilities: {
//       companyInfo: true,
//       servicesAndContact: true,
//       industryTheme: true,
//       founderProfile: true,
//       statsCounters: true,
//       googleMap: true,
//       portfolio: false,
//       galleryAndReviews: false,
//       enhancedHeroAnimations: false,
//     },
//   },
//   {
//     id: 'professional',
//     tierName: 'Professional',
//     price: 2999,
//     popular: true,
//     tagline: 'Showcase your work, photo gallery & verified client reviews.',
//     includedFeatures: [
//       'Everything in Standard',
//       'Portfolio / Projects Showcase Section',
//       'Image Gallery Grid & Client Reviews / Testimonials',
//     ],
//     capabilities: {
//       companyInfo: true,
//       servicesAndContact: true,
//       industryTheme: true,
//       founderProfile: true,
//       statsCounters: true,
//       googleMap: true,
//       portfolio: true,
//       galleryAndReviews: true,
//       enhancedHeroAnimations: false,
//     },
//   },
//   {
//     id: 'premium',
//     tierName: 'Premium',
//     price: 3999,
//     tagline: 'Flagship visual polish, enhanced hero & smooth animations.',
//     includedFeatures: [
//       'Everything in Professional',
//       'Enhanced Hero Layout, Visual Polish & Smooth Animations',
//     ],
//     capabilities: {
//       companyInfo: true,
//       servicesAndContact: true,
//       industryTheme: true,
//       founderProfile: true,
//       statsCounters: true,
//       googleMap: true,
//       portfolio: true,
//       galleryAndReviews: true,
//       enhancedHeroAnimations: true,
//     },
//   },
// ];

// export function getTemplateTier(tierId) {
//   return TEMPLATE_TIERS.find((t) => t.id === tierId) || TEMPLATE_TIERS[0];
// }

export const INDUSTRIES = [
  {
    key: 'hospital',
    label: 'Hospital / Healthcare',
    primaryColor: '#0284c7',
    secondaryColor: '#0f172a',
    accentColor: '#10b981',
    softBg: '#f0f9ff',
    heroGradient: 'linear-gradient(135deg, #0369a1 0%, #0284c7 55%, #0d9488 100%)',
    fontStyle: "'Plus Jakarta Sans', sans-serif",
    badgeText: 'Trusted Medical & Patient Care',
    ctaText: 'Book an Appointment',
    servicesHeading: 'Clinical Specialties & Services',
    projectsHeading: 'Medical Facilities & Programs',
    iconName: 'HeartPulse',
  },
  {
    key: 'it_software',
    label: 'IT & Software',
    primaryColor: '#4f46e5',
    secondaryColor: '#09090b',
    accentColor: '#06b6d4',
    softBg: '#eef2ff',
    heroGradient: 'linear-gradient(135deg, #1e1b4b 0%, #4338ca 55%, #0891b2 100%)',
    fontStyle: "'Inter', sans-serif",
    badgeText: 'Enterprise Technology Partner',
    ctaText: 'Start a Project',
    servicesHeading: 'Engineering & Cloud Capabilities',
    projectsHeading: 'Shipped Products & Case Studies',
    iconName: 'Code2',
  },
  {
    key: 'real_estate',
    label: 'Real Estate',
    primaryColor: '#b45309',
    secondaryColor: '#1c1917',
    accentColor: '#d97706',
    softBg: '#fffbeb',
    heroGradient: 'linear-gradient(135deg, #292524 0%, #78350f 55%, #b45309 100%)',
    fontStyle: "'Playfair Display', Georgia, serif",
    badgeText: 'Signature Properties & Developments',
    ctaText: 'Schedule a Viewing',
    servicesHeading: 'Advisory & Property Services',
    projectsHeading: 'Featured Developments & Listings',
    iconName: 'Building2',
  },
  {
    key: 'restaurant',
    label: 'Restaurant & Hospitality',
    primaryColor: '#dc2626',
    secondaryColor: '#18181b',
    accentColor: '#f59e0b',
    softBg: '#fef2f2',
    heroGradient: 'linear-gradient(135deg, #450a0a 0%, #b91c1c 55%, #d97706 100%)',
    fontStyle: "'Playfair Display', Georgia, serif",
    badgeText: 'Crafted Dining & Culinary Experience',
    ctaText: 'Reserve a Table',
    servicesHeading: 'Signature Menu & Dining',
    projectsHeading: 'Chef Specials & Events',
    iconName: 'UtensilsCrossed',
  },
];


// Get industry-specific theme
export function getIndustryTheme(industryKey) {
  return (
    INDUSTRIES.find((i) => i.key === industryKey) ||
    INDUSTRIES[0]
  );
}


// ==========================================
// FOUR WEBSITE TEMPLATE TIERS
// ==========================================

export const TEMPLATE_TIERS = [
  {
    id: 'basic',
    tierName: 'Basic',
    price: 999,
    tagline: 'Clean essential presence to get your business online fast.',

    includedFeatures: [
      'Company Info, Logo, Tagline & About Section',
      'Services Offered & Contact Details Footer',
      'Industry-Specific Theme (Colors, Icons, Hero Style)',
    ],

    capabilities: {
      companyInfo: true,
      servicesAndContact: true,
      industryTheme: true,
      founderProfile: false,
      statsCounters: false,
      googleMap: false,
      portfolio: false,
      galleryAndReviews: false,
      enhancedHeroAnimations: false,
    },
  },

  {
    id: 'standard',
    tierName: 'Standard',
    price: 1999,
    tagline: 'Build trust with leadership bio, live stats & Google Map.',

    includedFeatures: [
      'Everything in Basic',
      'Founder Photo & About the Founder Profile',
      'Stats Counters (Total Projects / Total Clients)',
      'Live Free Google Map Embed Preview',
    ],

    capabilities: {
      companyInfo: true,
      servicesAndContact: true,
      industryTheme: true,
      founderProfile: true,
      statsCounters: true,
      googleMap: true,
      portfolio: false,
      galleryAndReviews: false,
      enhancedHeroAnimations: false,
    },
  },

  {
    id: 'professional',
    tierName: 'Professional',
    price: 2999,
    popular: true,
    tagline: 'Showcase your work, photo gallery & verified client reviews.',

    includedFeatures: [
      'Everything in Standard',
      'Portfolio / Projects Showcase Section',
      'Image Gallery Grid & Client Reviews / Testimonials',
    ],

    capabilities: {
      companyInfo: true,
      servicesAndContact: true,
      industryTheme: true,
      founderProfile: true,
      statsCounters: true,
      googleMap: true,
      portfolio: true,
      galleryAndReviews: true,
      enhancedHeroAnimations: false,
    },
  },

  {
    id: 'premium',
    tierName: 'Premium',
    price: 3999,
    tagline: 'Flagship visual polish, enhanced hero & smooth animations.',

    includedFeatures: [
      'Everything in Professional',
      'Enhanced Hero Layout, Visual Polish & Smooth Animations',
    ],

    capabilities: {
      companyInfo: true,
      servicesAndContact: true,
      industryTheme: true,
      founderProfile: true,
      statsCounters: true,
      googleMap: true,
      portfolio: true,
      galleryAndReviews: true,
      enhancedHeroAnimations: true,
    },
  },
];


// Get frontend template metadata
export function getTemplateTier(tierId) {
  return (
    TEMPLATE_TIERS.find((t) => t.id === tierId) ||
    TEMPLATE_TIERS[0]
  );
}