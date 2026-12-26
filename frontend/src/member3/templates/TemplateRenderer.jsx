// import React, { useMemo } from 'react';
// import BasicTemplate from './BasicTemplate';
// import StandardTemplate from './StandardTemplate';
// import ProfessionalTemplate from './ProfessionalTemplate';
// import PremiumTemplate from './PremiumTemplate';
// import TemplateError from '../components/templates/TemplateError';
// import { getTemplateConfig, normalizeTemplateKey } from '../themes/templateFeatures';
// import { buildScopedThemeVars, resolveThemeConfig } from '../themes/themeUtils';
// import { normalizeBusinessData } from '../utils/websiteNormalizer';

// const TEMPLATE_COMPONENTS = {
//   basic: BasicTemplate,
//   standard: StandardTemplate,
//   professional: ProfessionalTemplate,
//   premium: PremiumTemplate,
// };

// /**
//  * Central reusable renderer for Preview, Public Website, and Thumbnail modes.
//  */
// export default function TemplateRenderer({
//   business,
//   template,
//   theme = null,
//   mode = 'public',
// }) {
//   const normalizedBusiness = useMemo(() => normalizeBusinessData(business), [business]);

//   const templateKey = useMemo(() => {
//     const raw =
//       typeof template === 'string'
//         ? template
//         : template?.tier_name || template?.tierKey || template?.id;
//     return normalizeTemplateKey(raw);
//   }, [template]);

//   const templateConfig = useMemo(() => getTemplateConfig(templateKey), [templateKey]);

//   const resolvedTheme = useMemo(() => {
//     const industryInput = normalizedBusiness?.industry || normalizedBusiness?.rawIndustry || theme?.industry_key;
//     return resolveThemeConfig(industryInput, theme);
//   }, [normalizedBusiness, theme]);

//   const scopedVars = useMemo(
//     () => (resolvedTheme.valid ? buildScopedThemeVars(resolvedTheme.theme) : {}),
//     [resolvedTheme]
//   );

//   if (!normalizedBusiness) {
//     return (
//       <TemplateError
//         title="Business Data Unavailable"
//         message="No valid business record was provided to render this website."
//       />
//     );
//   }

//   if (!templateKey || !templateConfig || !TEMPLATE_COMPONENTS[templateKey]) {
//     return (
//       <TemplateError
//         title="Invalid Template Configuration"
//         message="The requested website template tier is not recognized. Supported tiers are Basic, Standard, Professional, and Premium."
//       />
//     );
//   }

//   if (!resolvedTheme.valid) {
//     return (
//       <TemplateError
//         title="Unsupported Industry Configuration"
//         message={resolvedTheme.error}
//       />
//     );
//   }

//   const ActiveTemplate = TEMPLATE_COMPONENTS[templateKey];

//   return (
//     <div style={scopedVars} data-template-tier={templateKey} data-industry={resolvedTheme.theme.key}>
//       <ActiveTemplate
//         business={normalizedBusiness}
//         theme={resolvedTheme.theme}
//         features={templateConfig.features}
//         mode={mode}
//       />
//     </div>
//   );
// }

import React, { useMemo } from 'react';

import BasicTemplate from './BasicTemplate';
import StandardTemplate from './StandardTemplate';
import ProfessionalTemplate from './ProfessionalTemplate';
import PremiumTemplate from './PremiumTemplate';

import TemplateError from '../components/templates/TemplateError';

import {
  getTemplateConfig,
  normalizeTemplateKey
} from '../themes/templateFeatures';

import {
  buildScopedThemeVars,
  resolveThemeConfig
} from '../themes/themeUtils';

import { normalizeBusinessData } from '../utils/websiteNormalizer';

import '../index.css';
import '../module.css';

const TEMPLATE_COMPONENTS = {
  basic: BasicTemplate,
  standard: StandardTemplate,
  professional: ProfessionalTemplate,
  premium: PremiumTemplate
};


// Adapt backend business information for existing templates
function adaptBusinessData(raw) {
  if (!raw || typeof raw !== 'object') {
    return null;
  }

  const contact =
    raw.contact_details ||
    raw.contactDetails ||
    raw.contact ||
    {};

  const founder = raw.founder || {};
  const stats = raw.stats || {};

  const industryAliases = {
    it_software: 'software',
    real_estate: 'real-estate'
  };

  return {
    ...raw,

    industry:
      industryAliases[raw.industry] || raw.industry,

    company_name:
      raw.company_name || raw.companyName,

    about_company:
      raw.about_company || raw.aboutCompany,

    logo_url:
      raw.logo_url || raw.logoUrl,

    founder_name:
      raw.founder_name ||
      raw.founderName ||
      founder.name,

    founder_photo_url:
      raw.founder_photo_url ||
      raw.founderPhotoUrl ||
      founder.photoUrl,

    founder_bio:
      raw.founder_bio ||
      raw.founderBio ||
      raw.about_founder ||
      raw.aboutFounder ||
      founder.bio,

    total_projects:
      raw.total_projects ??
      raw.totalProjects ??
      stats.totalProjects,

    total_clients:
      raw.total_clients ??
      raw.totalClients ??
      stats.totalClients,

    gallery:
      raw.gallery_images ??
      raw.galleryImages ??
      raw.gallery ??
      [],

    phone:
      raw.phone || contact.phone,

    business_email:
      raw.business_email ||
      raw.email ||
      contact.email,

    business_address:
      raw.business_address ||
      raw.address ||
      contact.address,

    social_links:
      raw.social_links ||
      raw.socialLinks ||
      contact.social_links ||
      contact.socialLinks ||
      {},

    google_map_url:
      raw.google_map_url ||
      raw.googleMapUrl ||
      raw.google_map_link ||
      raw.googleMapLink ||
      contact.googleMapUrl,

    portfolio: Array.isArray(raw.portfolio)
      ? raw.portfolio.map(item => ({
          ...item,
          project_url:
            item.project_url ||
            item.projectUrl ||
            item.project_link ||
            item.projectLink
        }))
      : [],

    reviews: Array.isArray(raw.reviews)
      ? raw.reviews.map(item => ({
          ...item,
          designation:
            item.designation ||
            item.role ||
            item.role_or_company ||
            item.roleOrCompany
        }))
      : []
  };
}


// Adapt backend theme information
function adaptTheme(theme) {
  if (!theme) return null;

  const font =
    theme.font_style || theme.fontStyle || '';

  const fontName = font
    .split(',')[0]
    .trim()
    .replace(/['"]/g, '');

  return {
    ...theme,

    industry_key:
      theme.industry_key || theme.industryKey,

    primary_color:
      theme.primary_color || theme.primaryColor,

    secondary_color:
      theme.secondary_color || theme.secondaryColor,

    accent_color:
      theme.accent_color || theme.accentColor,

    heading_font:
      theme.heading_font || fontName,

    body_font:
      theme.body_font || fontName,

    hero_image_url:
      theme.hero_image_url ||
      theme.heroImageUrl ||
      theme.banner_image_url ||
      theme.bannerImageUrl
  };
}


export default function TemplateRenderer({
  business,
  template,
  theme = null,
  mode = 'public'
}) {

  const normalizedBusiness = useMemo(
    () => normalizeBusinessData(
      adaptBusinessData(business)
    ),
    [business]
  );

  const templateKey = useMemo(() => {
    const raw =
      typeof template === 'string'
        ? template
        : template?.tier_name ||
          template?.tierName ||
          template?.tierKey ||
          template?.id;

    return normalizeTemplateKey(raw);
  }, [template]);

  const templateConfig = useMemo(
    () => getTemplateConfig(templateKey),
    [templateKey]
  );

  const resolvedTheme = useMemo(() => {
    const industryInput =
      normalizedBusiness?.industry ||
      normalizedBusiness?.rawIndustry ||
      theme?.industry_key;

    return resolveThemeConfig(
      industryInput,
      adaptTheme(theme)
    );
  }, [normalizedBusiness, theme]);

  const scopedVars = useMemo(
    () => resolvedTheme.valid
      ? buildScopedThemeVars(resolvedTheme.theme)
      : {},
    [resolvedTheme]
  );

  if (!normalizedBusiness) {
    return (
      <TemplateError
        title="Business Data Unavailable"
        message="No valid business record was provided."
      />
    );
  }

  if (
    !templateKey ||
    !templateConfig ||
    !TEMPLATE_COMPONENTS[templateKey]
  ) {
    return (
      <TemplateError
        title="Invalid Template Configuration"
        message="Select a supported template tier."
      />
    );
  }

  if (!resolvedTheme.valid) {
    return (
      <TemplateError
        title="Unsupported Industry Configuration"
        message={resolvedTheme.error}
      />
    );
  }

  const ActiveTemplate =
    TEMPLATE_COMPONENTS[templateKey];
      return (
    <div className="m3-site">
      <div
        style={scopedVars}
        data-template-tier={templateKey}
        data-industry={resolvedTheme.theme.key}
      >
        <ActiveTemplate
          business={normalizedBusiness}
          theme={resolvedTheme.theme}
          features={templateConfig.features}
          mode={mode}
        />
      </div>
    </div>
  );
}

//   return (
//     <div
//       style={scopedVars}
//       data-template-tier={templateKey}
//       data-industry={resolvedTheme.theme.key}
//     >
//       <ActiveTemplate
//         business={normalizedBusiness}
//         theme={resolvedTheme.theme}
//         features={templateConfig.features}
//         mode={mode}
//       />
//     </div>
//   );
// }