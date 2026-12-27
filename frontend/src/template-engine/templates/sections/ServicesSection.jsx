import React from 'react';
import { motion } from 'framer-motion';
import { getServiceIcon } from './iconRegistry';

export default function ServicesSection({
  services = [],
  theme,
  variant = 'basic',
  animate = false,
}) {
  if (!Array.isArray(services) || services.length === 0) {
    return null;
  }

  const gridCols =
    services.length === 1
      ? 'grid-cols-1 max-w-xl'
      : services.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="services"
      className="border-y py-14 sm:py-20"
      style={{
        backgroundColor: 'var(--site-background)',
        borderColor: 'var(--site-border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <span
            className="text-xs font-semibold uppercase tracking-[0.18em]"
            style={{ color: 'var(--site-accent)' }}
          >
            What We Offer
          </span>
          <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
            {theme.terminology.servicesHeading}
          </h2>
          <p className="mt-3 text-base" style={{ color: 'var(--site-muted)' }}>
            {theme.terminology.servicesSubheading}
          </p>
        </div>

        <div className={`mt-10 grid gap-6 ${gridCols}`}>
          {services.map((service, index) => {
            const Icon = getServiceIcon(service.icon, theme.iconKeys, index);
            const CardWrapper = animate ? motion.article : 'article';
            const cardProps = animate
              ? {
                  initial: { opacity: 0, y: 14 },
                  whileInView: { opacity: 1, y: 0 },
                  viewport: { once: true, amount: 0.2 },
                  transition: { duration: 0.35, delay: Math.min(index * 0.05, 0.25) },
                }
              : {};

            return (
              <CardWrapper
                key={service.id || `${service.title}-${index}`}
                {...cardProps}
                className={`group flex flex-col rounded-xl border bg-white p-6 transition ${
                  variant === 'premium' ? 'hover:-translate-y-1 hover:shadow-lg' : 'hover:shadow-md'
                }`}
                style={{ borderColor: 'var(--site-border)' }}
              >
                <div
                  className="flex h-11 w-11 items-center justify-center rounded-lg text-white"
                  style={{
                    backgroundColor:
                      index % 2 === 0 ? 'var(--site-primary)' : 'var(--site-secondary)',
                  }}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="site-heading mt-4 text-lg font-bold">{service.title}</h3>
                {service.description ? (
                  <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--site-muted)' }}>
                    {service.description}
                  </p>
                ) : null}
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
