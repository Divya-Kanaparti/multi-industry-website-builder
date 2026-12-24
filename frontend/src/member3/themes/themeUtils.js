import { INDUSTRY_THEMES, normalizeIndustryKey } from './industryThemes';

const HEX_COLOR_RE = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

const ALLOWED_FONT_STACKS = {
  Manrope: "'Manrope', 'Plus Jakarta Sans', system-ui, sans-serif",
  'Plus Jakarta Sans': "'Plus Jakarta Sans', 'Manrope', system-ui, sans-serif",
  Inter: "'Inter', system-ui, sans-serif",
  'Space Grotesk': "'Space Grotesk', 'Sora', system-ui, sans-serif",
  Sora: "'Sora', 'Space Grotesk', system-ui, sans-serif",
  'Playfair Display': "'Playfair Display', 'Cormorant Garamond', Georgia, serif",
  'Cormorant Garamond': "'Cormorant Garamond', 'Playfair Display', Georgia, serif",
  'DM Sans': "'DM Sans', 'Inter', system-ui, sans-serif",
  'DM Serif Display': "'DM Serif Display', 'Cormorant Garamond', Georgia, serif",
};

export function isValidHexColor(value) {
  return typeof value === 'string' && HEX_COLOR_RE.test(value.trim());
}

export function sanitizeFontStack(fontName, fallbackStack) {
  if (!fontName || typeof fontName !== 'string') return fallbackStack;
  const trimmed = fontName.trim();
  return ALLOWED_FONT_STACKS[trimmed] || fallbackStack;
}

export function isSafeHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSafeGoogleMapsEmbedUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    const isGoogleHost =
      host === 'www.google.com' ||
      host === 'maps.google.com' ||
      host === 'google.com' ||
      host.endsWith('.google.com');
    if (!isGoogleHost) return false;
    return parsed.pathname.includes('/maps');
  } catch {
    return false;
  }
}

/**
 * Resolves and validates an industry theme from local defaults and optional backend theme overrides.
 * Returns an explicit error if the industry identifier is unknown.
 */
export function resolveThemeConfig(industryInput, backendTheme = null) {
  const candidateKey = normalizeIndustryKey(
    industryInput || backendTheme?.industry_key || backendTheme?.industry
  );

  if (!candidateKey || !INDUSTRY_THEMES[candidateKey]) {
    return {
      valid: false,
      theme: null,
      error: `Unknown industry identifier: "${industryInput || backendTheme?.industry_key || 'missing'}". Supported industries are hospital, software, restaurant, and real-estate.`,
    };
  }

  const base = INDUSTRY_THEMES[candidateKey];
  const primary = isValidHexColor(backendTheme?.primary_color)
    ? backendTheme.primary_color.trim()
    : base.colors.primary;
  const secondary = isValidHexColor(backendTheme?.secondary_color)
    ? backendTheme.secondary_color.trim()
    : base.colors.secondary;
  const accent = isValidHexColor(backendTheme?.accent_color)
    ? backendTheme.accent_color.trim()
    : base.colors.accent;
  const background = isValidHexColor(backendTheme?.background_color)
    ? backendTheme.background_color.trim()
    : base.colors.background;
  const text = isValidHexColor(backendTheme?.text_color)
    ? backendTheme.text_color.trim()
    : base.colors.text;

  const headingFont = sanitizeFontStack(backendTheme?.heading_font, base.fonts.headingStack);
  const bodyFont = sanitizeFontStack(backendTheme?.body_font, base.fonts.bodyStack);
  const heroImageUrl = isSafeHttpUrl(backendTheme?.hero_image_url)
    ? backendTheme.hero_image_url.trim()
    : base.imagery.hero;

  return {
    valid: true,
    error: null,
    theme: {
      ...base,
      colors: {
        ...base.colors,
        primary,
        secondary,
        accent,
        background,
        text,
      },
      fonts: {
        ...base.fonts,
        headingStack: headingFont,
        bodyStack: bodyFont,
      },
      imagery: {
        ...base.imagery,
        hero: heroImageUrl,
      },
    },
  };
}

// Choose the higher contrast foreground for each configured accent.
export function accentForeground(hex) {
  if (!isValidHexColor(hex)) return '#FFFFFF';
  const rgb = hex.trim().slice(1).match(hex.trim().length === 4 ? /./g : /../g);
  const [r, g, b] = rgb.map(channel => {
    const c = parseInt(channel.length === 1 ? channel.repeat(2) : channel, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luminance > Math.sqrt(0.0525) - 0.05 ? '#000000' : '#FFFFFF';
}

/**
 * Generates CSS custom properties scoped strictly to the rendered website container.
 */
export function buildScopedThemeVars(theme) {
  if (!theme) return {};
  return {
    '--site-primary': theme.colors.primary,
    '--site-secondary': theme.colors.secondary,
    '--site-accent': theme.colors.accent,
    '--site-on-accent': accentForeground(theme.colors.accent),
    '--site-background': theme.colors.background,
    '--site-surface': theme.colors.surface,
    '--site-dark-bg': theme.colors.darkBackground,
    '--site-text': theme.colors.text,
    '--site-muted': theme.colors.mutedText,
    '--site-border': theme.colors.border,
    '--site-hero-overlay': theme.colors.heroOverlay,
    '--site-hero-text': theme.colors.heroText,
    '--site-btn-text': theme.colors.buttonText,
    '--site-heading-font': theme.fonts.headingStack,
    '--site-body-font': theme.fonts.bodyStack,
    '--site-radius': theme.styleProfile.borderRadius,
  };
}
