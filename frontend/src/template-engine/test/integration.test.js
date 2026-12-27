import { it, expect } from 'vitest';
import { normalizeCatalog } from '../utils/catalog';
import { getGoogleMapsDirectionsUrl, sanitizeExternalUrl } from '../utils/websiteHelpers';
import { MOCK_TEMPLATES } from '../data/mockTemplates';

const catalog = MOCK_TEMPLATES.map(({tier_name, price}, i) => ({
  id: 80 + i, tier_name, price: price.toFixed(2)
}));

it('keeps server IDs and adds card labels even when the API returns minimal rows', () => {
  const result = normalizeCatalog([...catalog].reverse());
  expect(result[3].id).toBe(83);
  expect(result[3].included_labels.length).toBeGreaterThan(0);
});
it('rejects missing tiers and pricing mismatches', () => {
  expect(() => normalizeCatalog(catalog.slice(1))).toThrow();
  expect(() => normalizeCatalog([{...catalog[0],price:0}, ...catalog.slice(1)])).toThrow();
});
it('accepts local assets and rejects protocol-relative links', () => {
  expect(sanitizeExternalUrl('/images/test.svg')).toBe('/images/test.svg');
  expect(sanitizeExternalUrl('//example.org')).toBeNull();
});
it('uses the address if a map link belongs to an unrelated domain', () => {
  expect(getGoogleMapsDirectionsUrl('Vijayawada', 'https://example.com/google.com/maps')).toContain('www.google.com/maps/search');
});
