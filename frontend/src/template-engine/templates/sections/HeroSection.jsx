import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Phone } from 'lucide-react';
import SafeImage from '../../components/templates/SafeImage';

export default function HeroSection({
  business,
  theme,
  variant = 'basic',
  hasPortfolio = false,
  animate = false,
}) {
  const heroImage = business.heroImageUrl || theme.imagery.hero;
  const primaryHref = business.contact.phoneHref || '#contact';
  const primaryLabel = business.contact.phoneHref
    ? theme.terminology.ctaCall || theme.terminology.ctaPrimary
    : theme.terminology.ctaPrimary;

  const secondaryHref =
    hasPortfolio && business.portfolio.length > 0 && theme.terminology.ctaPortfolio
      ? '#portfolio'
      : business.services.length ? '#services' : '#contact';
  const secondaryLabel =
    hasPortfolio && business.portfolio.length > 0 && theme.terminology.ctaPortfolio
      ? theme.terminology.ctaPortfolio
      : business.services.length ? theme.terminology.ctaSecondary : 'Contact us';

  // Variant 1: BASIC (Essential) — Clean, balanced light editorial hero
  if (variant === 'basic') {
    return (
      <section
        id="top"
        className="border-b py-12 sm:py-16"
        style={{
          backgroundColor: 'var(--site-background)',
          borderColor: 'var(--site-border)',
        }}
      >
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span
              className="inline-block rounded-full px-3.5 py-1 text-xs font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--site-surface)',
                color: 'var(--site-primary)',
                border: '1px solid var(--site-border)',
              }}
            >
              {theme.terminology.eyebrow}
            </span>
            <h1 className="site-heading mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              {business.companyName}
            </h1>
            {business.tagline ? (
              <p
                className="mt-4 max-w-2xl text-base leading-relaxed sm:text-lg"
                style={{ color: 'var(--site-muted)' }}
              >
                {business.tagline}
              </p>
            ) : null}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold shadow-sm transition hover:opacity-90"
                style={{ backgroundColor: 'var(--site-primary)', color: 'var(--site-btn-text)' }}
              >
                {business.contact.phoneHref ? <Phone className="h-4 w-4" /> : null}
                {primaryLabel}
              </a>
              <a
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg border bg-white px-5 py-3 text-sm font-semibold transition hover:bg-slate-50"
                style={{ borderColor: 'var(--site-border)', color: 'var(--site-text)' }}
              >
                {secondaryLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border shadow-md" style={{ borderColor: 'var(--site-border)' }}>
              <SafeImage
                src={heroImage}
                fallbackSrc={theme.imagery.hero}
                alt={`${business.companyName} showcase`}
                className="h-64 w-full sm:h-80"
                eager
              />
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Variant 2: STANDARD (Elevate) — Modern split-screen hero with dark contrast panel
  if (variant === 'standard') {
    return (
      <section
        id="top"
        className="relative overflow-hidden"
        style={{ backgroundColor: 'var(--site-dark-bg)', color: 'var(--site-hero-text)' }}
      >
        <div className="mx-auto grid max-w-6xl items-stretch lg:grid-cols-12">
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:py-20 lg:pr-10">
            <p
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--site-accent)' }}
            >
              {theme.badge}
            </p>
            <h1 className="site-heading mt-3 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              {business.companyName}
            </h1>
            {business.tagline ? (
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
                {business.tagline}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold transition hover:opacity-90"
                style={{ backgroundColor: 'var(--site-accent)', color: 'var(--site-on-accent)' }}
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {secondaryLabel}
              </a>
            </div>
          </div>

          <div className="relative min-h-[260px] lg:col-span-6 lg:min-h-[460px]">
            <SafeImage
              src={heroImage}
              fallbackSrc={theme.imagery.hero}
              alt={`${business.companyName} featured environment`}
              className="h-full w-full"
              eager
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background: 'linear-gradient(90deg, rgba(15,23,42,0.45) 0%, rgba(15,23,42,0.05) 55%)',
              }}
            />
          </div>
        </div>
      </section>
    );
  }

  // Variant 3: PROFESSIONAL (Prestige) — Sophisticated editorial banner with framed visual
  if (variant === 'professional') {
    return (
      <section
        id="top"
        className="border-b py-14 sm:py-20"
        style={{ backgroundColor: 'var(--site-background)', borderColor: 'var(--site-border)' }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span
                className="h-0.5 w-10"
                style={{ backgroundColor: 'var(--site-accent)' }}
                aria-hidden="true"
              />
              <span
                className="text-xs font-semibold uppercase tracking-[0.2em]"
                style={{ color: 'var(--site-primary)' }}
              >
                {theme.terminology.eyebrow}
              </span>
            </div>
            <h1 className="site-heading mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              {business.companyName}
            </h1>
            {business.tagline ? (
              <p
                className="mt-5 text-lg leading-relaxed sm:text-xl"
                style={{ color: 'var(--site-muted)' }}
              >
                {business.tagline}
              </p>
            ) : null}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={primaryHref}
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold shadow-sm transition hover:opacity-90"
                style={{ backgroundColor: 'var(--site-primary)', color: 'var(--site-btn-text)' }}
              >
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={secondaryHref}
                className="inline-flex items-center gap-2 rounded-lg border px-6 py-3.5 text-sm font-semibold transition hover:bg-white"
                style={{ borderColor: 'var(--site-border)', color: 'var(--site-text)' }}
              >
                {secondaryLabel}
              </a>
            </div>
          </div>

          <div
            className="mt-10 overflow-hidden rounded-2xl border shadow-lg"
            style={{ borderColor: 'var(--site-border)' }}
          >
            <SafeImage
              src={heroImage}
              fallbackSrc={theme.imagery.hero}
              alt={`${business.companyName} editorial showcase`}
              className="h-64 w-full sm:h-96 lg:h-[420px]"
              eager
            />
          </div>
        </div>
      </section>
    );
  }

  // Variant 4: PREMIUM (Signature) — Immersive full-bleed photographic hero with layered overlay & motion
  const Wrapper = animate ? motion.div : 'div';
  const motionProps = animate
    ? {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.55, ease: 'easeOut' },
      }
    : {};

  return (
    <section
      id="top"
      className="relative flex min-h-[500px] items-center overflow-hidden sm:min-h-[580px]"
      style={{ backgroundColor: 'var(--site-dark-bg)', color: '#FFFFFF' }}
    >
      <SafeImage
        src={heroImage}
        fallbackSrc={theme.imagery.hero}
        alt={`${business.companyName} hero backdrop`}
        className="absolute inset-0 h-full w-full object-cover"
        eager
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(8,13,28,0.88) 0%, rgba(8,13,28,0.66) 48%, rgba(8,13,28,var(--hero-end-opacity,0.24)) 100%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-20 sm:px-6">
        <Wrapper {...motionProps} className="max-w-[54rem]">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-sm"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: 'var(--site-accent)' }}
              aria-hidden="true"
            />
            {theme.terminology.eyebrow}
          </span>
          <h1 className="site-heading mt-5 text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
            {business.companyName}
          </h1>
          {business.tagline ? (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white sm:text-xl">
              {business.tagline}
            </p>
          ) : null}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href={primaryHref}
              className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:opacity-95"
              style={{ backgroundColor: 'var(--site-accent)', color: 'var(--site-on-accent)' }}
            >
              {primaryLabel}
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
            >
              {secondaryLabel}
            </a>
          </div>
        </Wrapper>
      </div>
    </section>
  );
}
