import React from 'react';
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import TemplateRenderer from '../templates/TemplateRenderer';
import { MOCK_BUSINESSES } from '../data/mockBusiness';
import { MOCK_TEMPLATES } from '../data/mockTemplates';
import { MOCK_THEMES } from '../data/mockThemes';
import { ORDERED_INDUSTRY_KEYS } from '../themes/industryThemes';
import { formatPriceINR, ORDERED_TEMPLATE_KEYS } from '../themes/templateFeatures';
import { sanitizeExternalUrl, sanitizePhoneHref } from '../utils/websiteHelpers';

describe('Member 3 — 16 Industry × Template Combinations', () => {
  ORDERED_INDUSTRY_KEYS.forEach((industry) => {
    ORDERED_TEMPLATE_KEYS.forEach((tierKey) => {
      it(`renders ${industry} × ${tierKey} without errors or invalid tokens`, () => {
        const business = MOCK_BUSINESSES[industry];
        const template = MOCK_TEMPLATES.find((t) => t.tier_name === tierKey);
        const theme = MOCK_THEMES[industry];

        const { container } = render(
          <TemplateRenderer
            business={business}
            template={template}
            theme={theme}
            mode="public"
          />
        );

        expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(business.company_name);
        expect(container.textContent).not.toContain('undefined');
        expect(container.textContent).not.toContain('NaN');
        expect(container.textContent).not.toContain('[object Object]');
      });
    });
  });
});

describe('Member 3 — Strict Template Feature Matrix', () => {
  const hospital = MOCK_BUSINESSES.hospital;
  const theme = MOCK_THEMES.hospital;

  it('Basic strictly excludes founder, statistics, maps, portfolio, gallery, and reviews', () => {
    const { container } = render(
      <TemplateRenderer business={hospital} template="basic" theme={theme} mode="public" />
    );
    expect(container.querySelector('#founder')).toBeNull();
    expect(container.querySelector('#statistics')).toBeNull();
    expect(container.querySelector('#location')).toBeNull();
    expect(container.querySelector('#portfolio')).toBeNull();
    expect(container.querySelector('#gallery')).toBeNull();
    expect(container.querySelector('#reviews')).toBeNull();
  });

  it('Standard includes founder, statistics, and maps, but excludes portfolio, gallery, and reviews', () => {
    const { container } = render(
      <TemplateRenderer business={hospital} template="standard" theme={theme} mode="public" />
    );
    expect(container.querySelector('#founder')).not.toBeNull();
    expect(container.querySelector('#statistics')).not.toBeNull();
    expect(container.querySelector('#location')).not.toBeNull();
    expect(container.querySelector('#portfolio')).toBeNull();
    expect(container.querySelector('#gallery')).toBeNull();
    expect(container.querySelector('#reviews')).toBeNull();
  });

  it('Professional includes portfolio, gallery, and reviews', () => {
    const { container } = render(
      <TemplateRenderer business={hospital} template="professional" theme={theme} mode="public" />
    );
    expect(container.querySelector('#portfolio')).not.toBeNull();
    expect(container.querySelector('#gallery')).not.toBeNull();
    expect(container.querySelector('#reviews')).not.toBeNull();
  });

  it('Premium includes all sections plus back-to-top button', () => {
    const { container } = render(
      <TemplateRenderer business={hospital} template="premium" theme={theme} mode="public" />
    );
    expect(container.querySelector('#portfolio')).not.toBeNull();
    expect(container.querySelector('#gallery')).not.toBeNull();
    expect(container.querySelector('#reviews')).not.toBeNull();
    expect(screen.getByRole('button', { name: /back to top/i })).toBeInTheDocument();
  });
});

describe('Member 3 — Edge Cases, Validation & Formatting', () => {
  it('formats INR pricing accurately', () => {
    expect(formatPriceINR(999)).toBe('₹999');
    expect(formatPriceINR(1999)).toBe('₹1,999');
    expect(formatPriceINR(2999)).toBe('₹2,999');
    expect(formatPriceINR(3999)).toBe('₹3,999');
  });

  it('renders clear error for unknown industry instead of silent fallback', () => {
    const badBusiness = { ...MOCK_BUSINESSES.hospital, industry: 'unknown-niche' };
    render(<TemplateRenderer business={badBusiness} template="basic" mode="public" />);
    expect(screen.getByText(/Unsupported Industry Configuration/i)).toBeInTheDocument();
  });

  it('renders clear error for unknown template tier', () => {
    render(<TemplateRenderer business={MOCK_BUSINESSES.hospital} template="enterprise" mode="public" />);
    expect(screen.getByText(/Invalid Template Configuration/i)).toBeInTheDocument();
  });

  it('preserves valid zero statistics and handles empty optional sections', () => {
    const edgeBusiness = {
      id: 999,
      is_demo: false,
      company_name: 'Zero Metrics Clinic',
      industry: 'hospital',
      total_projects: 0,
      total_clients: 0,
      services: [{ id: 1, title: 'General Consultation', description: 'Primary care.' }],
      gallery: [],
      reviews: [],
      portfolio: [],
    };
    const { container } = render(
      <TemplateRenderer business={edgeBusiness} template="standard" mode="public" />
    );
    expect(container.querySelector('#statistics')).not.toBeNull();
    expect(container.textContent).toContain('0');
  });

  it('sanitizes unsafe URLs', () => {
    expect(sanitizeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(sanitizeExternalUrl('https://example.com')).toBe('https://example.com/');
    expect(sanitizePhoneHref('+91 90000 00000')).toBe('tel:+919000000000');
  });
});
