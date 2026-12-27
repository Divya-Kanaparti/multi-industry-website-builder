import React from 'react';
import { UserRound } from 'lucide-react';
import SafeImage from '../../components/templates/SafeImage';

export default function FounderSection({ business, theme }) {
  const { founder, isDemo } = business;
  const hasContent = Boolean(founder.name || founder.bio || founder.photoUrl);
  if (!hasContent) return null;

  // Never show a stock founder image for a real customer business if they didn't upload one
  const photoToShow = founder.photoUrl || (isDemo ? theme.imagery.founder : null);

  return (
    <section
      id="founder"
      className="py-14 sm:py-20"
      style={{ backgroundColor: 'var(--site-surface)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div
          className="grid items-center gap-8 overflow-hidden rounded-2xl border p-6 sm:p-10 lg:grid-cols-12"
          style={{
            backgroundColor: 'var(--site-background)',
            borderColor: 'var(--site-border)',
          }}
        >
          {photoToShow ? (
            <div className="lg:col-span-4">
              <div
                className="overflow-hidden rounded-xl border bg-white"
                style={{ borderColor: 'var(--site-border)' }}
              >
                <SafeImage
                  src={photoToShow}
                  alt={founder.name ? `${founder.name} portrait` : 'Founder portrait'}
                  className="h-72 w-full sm:h-80"
                />
              </div>
            </div>
          ) : (
            <div className="lg:col-span-3">
              <div
                className="flex h-44 w-full items-center justify-center rounded-xl border bg-white"
                style={{ borderColor: 'var(--site-border)', color: 'var(--site-primary)' }}
                aria-hidden="true"
              >
                <UserRound className="h-14 w-14 opacity-70" />
              </div>
            </div>
          )}

          <div className={photoToShow ? 'lg:col-span-8' : 'lg:col-span-9'}>
            <span
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--site-accent)' }}
            >
              {theme.terminology.founderHeading}
            </span>
            {founder.name ? (
              <h2 className="site-heading mt-2 text-2xl font-bold sm:text-3xl">
                {founder.name}
              </h2>
            ) : null}
            {founder.designation ? (
              <p
                className="mt-1 text-sm font-semibold"
                style={{ color: 'var(--site-primary)' }}
              >
                {founder.designation}
              </p>
            ) : null}
            {founder.bio ? (
              <p
                className="mt-4 text-base leading-relaxed"
                style={{ color: 'var(--site-muted)' }}
              >
                {founder.bio}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
