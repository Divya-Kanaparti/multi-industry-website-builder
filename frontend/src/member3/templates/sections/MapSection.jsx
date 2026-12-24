import React from 'react';
import { MapPin, Navigation } from 'lucide-react';
import {
  getGoogleMapsDirectionsUrl,
  getSafeGoogleMapsEmbedUrl,
} from '../../utils/websiteHelpers';

export default function MapSection({ contact, companyName, theme }) {
  const embedUrl = getSafeGoogleMapsEmbedUrl(contact.googleMapUrl, contact.address);
  const directionsUrl = getGoogleMapsDirectionsUrl(contact.address, contact.googleMapUrl);

  if (!embedUrl && !contact.address) {
    return null;
  }

  return (
    <section
      id="location"
      className="border-t py-14 sm:py-20"
      style={{
        backgroundColor: 'var(--site-surface)',
        borderColor: 'var(--site-border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--site-accent)' }}
            >
              Find Us
            </span>
            <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {theme.terminology.mapHeading}
            </h2>
            {contact.address ? (
              <p className="mt-2 flex items-center gap-2 text-sm" style={{ color: 'var(--site-muted)' }}>
                <MapPin className="h-4 w-4 shrink-0" style={{ color: 'var(--site-primary)' }} aria-hidden="true" />
                <span>{contact.address}</span>
              </p>
            ) : null}
          </div>

          {directionsUrl ? (
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition hover:opacity-90"
              style={{ backgroundColor: 'var(--site-primary)', color: 'var(--site-btn-text)' }}
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Get Directions
            </a>
          ) : null}
        </div>

        <div
          className="mt-8 overflow-hidden rounded-2xl border bg-slate-100 shadow-sm"
          style={{ borderColor: 'var(--site-border)' }}
        >
          {embedUrl ? (
            <iframe
              title={`${companyName} location map`}
              src={embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-72 w-full border-0 sm:h-96"
            />
          ) : (
            <div className="flex h-64 flex-col items-center justify-center p-6 text-center text-slate-600">
              <MapPin className="h-8 w-8 text-slate-400" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium">{contact.address}</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
