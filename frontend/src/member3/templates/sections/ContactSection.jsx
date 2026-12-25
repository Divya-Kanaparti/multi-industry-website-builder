import React from 'react';
import {
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
} from 'lucide-react';
import { getGoogleMapsDirectionsUrl } from '../../utils/websiteHelpers';

export default function ContactSection({ business, theme }) {
  const { contact } = business;
  const directionsUrl = getGoogleMapsDirectionsUrl(contact.address, contact.googleMapUrl);

  const socialItems = [
    { key: 'facebook', url: contact.socialLinks.facebook, label: 'Facebook', Icon: Facebook },
    { key: 'instagram', url: contact.socialLinks.instagram, label: 'Instagram', Icon: Instagram },
    { key: 'linkedin', url: contact.socialLinks.linkedin, label: 'LinkedIn', Icon: Linkedin },
    { key: 'youtube', url: contact.socialLinks.youtube, label: 'YouTube', Icon: Youtube },
  ].filter((item) => Boolean(item.url));

  const hasAnyContact =
    contact.phoneHref ||
    contact.emailHref ||
    contact.address ||
    contact.whatsappHref ||
    socialItems.length > 0;

  if (!hasAnyContact) return null;

  return (
    <section
      id="contact"
      className="border-t py-14 sm:py-20"
      style={{
        backgroundColor: 'var(--site-background)',
        borderColor: 'var(--site-border)',
      }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span
              className="text-xs font-semibold uppercase tracking-[0.18em]"
              style={{ color: 'var(--site-accent)' }}
            >
              Get In Touch
            </span>
            <h2 className="site-heading mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
              {theme.terminology.contactHeading}
            </h2>
            <p className="mt-3 text-base" style={{ color: 'var(--site-muted)' }}>
              Reach out directly using the verified contact channels below.
            </p>

            {socialItems.length > 0 ? (
              <div className="mt-6 flex flex-wrap gap-3">
                {socialItems.map(({ key, url, label, Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-lg border bg-white text-slate-700 transition hover:opacity-80"
                    style={{ borderColor: 'var(--site-border)' }}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {contact.phoneHref ? (
              <a
                href={contact.phoneHref}
                className="flex items-start gap-4 rounded-xl border bg-white p-5 transition hover:shadow-md"
                style={{ borderColor: 'var(--site-border)' }}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: 'var(--site-primary)' }}
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Phone
                  </p>
                  <p className="mt-1 break-words font-semibold text-slate-900">
                    {contact.phone}
                  </p>
                </div>
              </a>
            ) : null}

            {contact.emailHref ? (
              <a
                href={contact.emailHref}
                className="flex items-start gap-4 rounded-xl border bg-white p-5 transition hover:shadow-md"
                style={{ borderColor: 'var(--site-border)' }}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: 'var(--site-secondary)' }}
                >
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Email
                  </p>
                  <p className="mt-1 break-all font-semibold text-slate-900">
                    {contact.email}
                  </p>
                </div>
              </a>
            ) : null}

            {contact.whatsappHref ? (
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 rounded-xl border bg-white p-5 transition hover:shadow-md"
                style={{ borderColor: 'var(--site-border)' }}
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    WhatsApp
                  </p>
                  <p className="mt-1 font-semibold text-slate-900">Chat on WhatsApp</p>
                </div>
              </a>
            ) : null}

            {contact.address ? (
              <div
                className="flex items-start gap-4 rounded-xl border bg-white p-5"
                style={{ borderColor: 'var(--site-border)' }}
              >
                <div
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white"
                  style={{ backgroundColor: 'var(--site-accent)' }}
                >
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Address
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-slate-800">
                    {contact.address}
                  </p>
                  {directionsUrl ? (
                    <a
                      href={directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold"
                      style={{ color: 'var(--site-primary)' }}
                    >
                      <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                      Get Directions
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
