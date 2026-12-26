import React, { useMemo } from 'react';
import BasicTemplate from './BasicTemplate';
import StandardTemplate from './StandardTemplate';
import ProfessionalTemplate from './ProfessionalTemplate';
import PremiumTemplate from './PremiumTemplate';
import TemplateError from '../components/templates/TemplateError';
import { getTemplateConfig, normalizeTemplateKey } from '../themes/templateFeatures';
import { buildScopedThemeVars, resolveThemeConfig } from '../themes/themeUtils';
import { normalizeBusinessData } from '../utils/websiteNormalizer';

const TEMPLATE_COMPONENTS = {
  basic: BasicTemplate,
  standard: StandardTemplate,
  professional: ProfessionalTemplate,
  premium: PremiumTemplate,
};

/**
 * Central reusable renderer for Preview, Public Website, and Thumbnail modes.
 */
export default function TemplateRenderer({
  business,
  template,
  theme = null,
  mode = 'public',
}) {
  const normalizedBusiness = useMemo(() => normalizeBusinessData(business), [business]);

  const templateKey = useMemo(() => {
    const raw =
      typeof template === 'string'
        ? template
        : template?.tier_name || template?.tierKey || template?.id;
    return normalizeTemplateKey(raw);
  }, [template]);

  const templateConfig = useMemo(() => getTemplateConfig(templateKey), [templateKey]);

  const resolvedTheme = useMemo(() => {
    const industryInput = normalizedBusiness?.industry || normalizedBusiness?.rawIndustry || theme?.industry_key;
    return resolveThemeConfig(industryInput, theme);
  }, [normalizedBusiness, theme]);

  const scopedVars = useMemo(
    () => (resolvedTheme.valid ? buildScopedThemeVars(resolvedTheme.theme) : {}),
    [resolvedTheme]
  );

  if (!normalizedBusiness) {
    return (
      <TemplateError
        title="Business Data Unavailable"
        message="No valid business record was provided to render this website."
      />
    );
  }

  if (!templateKey || !templateConfig || !TEMPLATE_COMPONENTS[templateKey]) {
    return (
      <TemplateError
        title="Invalid Template Configuration"
        message="The requested website template tier is not recognized. Supported tiers are Basic, Standard, Professional, and Premium."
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

  const ActiveTemplate = TEMPLATE_COMPONENTS[templateKey];

  return (
    <div style={scopedVars} data-template-tier={templateKey} data-industry={resolvedTheme.theme.key}>
      <ActiveTemplate
        business={normalizedBusiness}
        theme={resolvedTheme.theme}
        features={templateConfig.features}
        mode={mode}
      />
    </div>
  );
}
