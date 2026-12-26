import React from 'react';
import { ArrowUp } from 'lucide-react';
import SafeImage from '../../components/templates/SafeImage';

export default function SiteFooter({
  business,
  navItems = [],
  showBackToTop = false,
  mode = 'public',
}) {
  const year = new Date().getFullYear();

  const handleLink = (e, id) => {
    if (mode === 'thumbnail') {
      e.preventDefault();
      return;
    }
    const target = e.currentTarget.ownerDocument.getElementById(id);
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer
      className="border-t py-10 text-slate-200"
      style={{ backgroundColor: 'var(--site-dark-bg)', borderColor: 'rgba(255,255,255,0.1)' }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            {business.logoUrl ? (
              <SafeImage
                src={business.logoUrl}
                alt={`${business.companyName} logo`}
                className="h-9 w-9 rounded-lg object-contain"
              />
            ) : null}
            <div>
              <p className="site-heading text-base font-bold text-white">
                {business.companyName}
              </p>
              {business.tagline ? (
                <p className="text-xs text-slate-400">{business.tagline}</p>
              ) : null}
            </div>
          </div>

          <nav className="flex flex-wrap gap-5" aria-label="Footer navigation">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLink(e, item.id)}
                className="text-sm text-slate-300 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {showBackToTop ? (
            <button
              type="button"
              onClick={(e) => handleLink(e, 'top')}
              className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-white/10 md:self-auto"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Top
            </button>
          ) : null}
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {year} {business.companyName}. All rights reserved.
          </p>
          {business.contact.email ? (
            <p className="break-all">{business.contact.email}</p>
          ) : null}
        </div>
      </div>
    </footer>
  );
}
