import React from 'react';
import SafeImage from '../../components/templates/SafeImage';

export default function AboutSection({ business, theme, variant = 'basic' }) {
  if (!business.aboutCompany) return null;

  const aboutImage = business.aboutImageUrl || theme.imagery.about;

  return (
    <section
      id="about"
      className="py-14 sm:py-20"
      style={{ backgroundColor: variant === 'standard' ? '#FFFFFF' : 'var(--site-surface)' }}
    >
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
        <div className={variant === 'professional' ? 'lg:col-span-6 lg:order-2' : 'lg:col-span-6'}>
          <span
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--site-accent)' }}
          >
            About Us
          </span>
          <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {theme.terminology.aboutHeading}
          </h2>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: 'var(--site-muted)' }}
          >
            {business.aboutCompany}
          </p>
          {business.contact.address ? (
            <div
              className="mt-6 inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium"
              style={{
                borderColor: 'var(--site-border)',
                backgroundColor: 'var(--site-background)',
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: 'var(--site-primary)' }}
                aria-hidden="true"
              />
              <span>{business.contact.address}</span>
            </div>
          ) : null}
        </div>

        <div className={variant === 'professional' ? 'lg:col-span-6 lg:order-1' : 'lg:col-span-6'}>
          <div
            className="overflow-hidden rounded-2xl border shadow-sm"
            style={{ borderColor: 'var(--site-border)' }}
          >
            <SafeImage
              src={aboutImage}
              fallbackSrc={theme.imagery.about}
              alt={`About ${business.companyName}`}
              className="h-64 w-full sm:h-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
