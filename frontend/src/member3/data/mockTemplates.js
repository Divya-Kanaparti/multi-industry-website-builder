import { TEMPLATE_TIERS, ORDERED_TEMPLATE_KEYS } from '../themes/templateFeatures';

export const MOCK_TEMPLATES = ORDERED_TEMPLATE_KEYS.map((key) => {
  const tier = TEMPLATE_TIERS[key];
  return {
    id: tier.id,
    tier_name: tier.tierKey,
    display_name: tier.tierName,
    design_name: tier.designName,
    price: tier.price,
    summary: tier.summary,
    included_features: Object.entries(tier.features)
      .filter(([, enabled]) => enabled)
      .map(([featureKey]) => featureKey),
    included_labels: tier.includedLabels,
    excluded_labels: tier.excludedLabels,
  };
});
