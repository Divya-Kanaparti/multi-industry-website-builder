import { useMemo } from 'react';
import { resolveThemeConfig, buildScopedThemeVars } from '../themes/themeUtils';

export function useWebsiteTheme(industryKey, backendTheme = null) {
  return useMemo(() => {
    const resolved = resolveThemeConfig(industryKey, backendTheme);
    return {
      ...resolved,
      cssVars: resolved.valid ? buildScopedThemeVars(resolved.theme) : {},
    };
  }, [industryKey, backendTheme]);
}
