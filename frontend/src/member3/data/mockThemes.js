import { INDUSTRY_THEMES, ORDERED_INDUSTRY_KEYS } from '../themes/industryThemes';

export const MOCK_THEMES = ORDERED_INDUSTRY_KEYS.reduce((acc, key) => {
  const t = INDUSTRY_THEMES[key];
  acc[key] = {
    industry_key: t.key,
    primary_color: t.colors.primary,
    secondary_color: t.colors.secondary,
    accent_color: t.colors.accent,
    background_color: t.colors.background,
    text_color: t.colors.text,
    hero_image_url: t.imagery.hero,
    heading_font: t.fonts.heading,
    body_font: t.fonts.body,
  };
  return acc;
}, {});
