import { TEMPLATE_TIERS, ORDERED_TEMPLATE_KEYS, normalizeTemplateKey } from '../themes/templateFeatures';

// The API owns IDs and prices. Card copy comes from the matching local layout.
export function normalizeCatalog(rows) {
  const tiers = new Map();
  for (const row of rows) {
    const key = normalizeTemplateKey(row.tier_name);
    const tier = TEMPLATE_TIERS[key];
    if (!tier || tiers.has(key) || row.id == null || Number(row.price) !== tier.price) {
      throw new Error('Unexpected template catalog');
    }
    tiers.set(key, {
      ...row,
      tier_name: key,
      display_name: tier.tierName,
      design_name: tier.designName,
      summary: tier.summary,
      included_labels: tier.includedLabels,
      excluded_labels: tier.excludedLabels,
    });
  }
  if (tiers.size !== ORDERED_TEMPLATE_KEYS.length || new Set(rows.map(r => String(r.id))).size !== tiers.size) {
    throw new Error('Incomplete template catalog');
  }
  return ORDERED_TEMPLATE_KEYS.map(key => tiers.get(key));
}
