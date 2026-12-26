import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import SafeImage from '../../components/templates/SafeImage';

export default function SiteNavbar({
  business,
  theme,
  navItems = [],
  variant = 'basic',
  mode = 'public',
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isDarkHeader =
    variant === 'premium' && (theme.key === 'software' || theme.key === 'real-estate');

  const handleNavClick = (event, targetId) => {
    setMobileOpen(false);
    if (mode === 'thumbnail') {
      event.preventDefault();
      return;
    }
    const target = event.currentTarget.ownerDocument.getElementById(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header
      className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${
        isDarkHeader ? 'text-white' : 'bg-white/95 text-slate-900'
      }`}
      style={{
        backgroundColor: isDarkHeader ? 'rgba(15, 23, 42, 0.92)' : undefined,
        borderColor: isDarkHeader ? 'rgba(255,255,255,0.12)' : 'var(--site-border)',
      }}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, 'top')}
          className="flex min-w-0 items-center gap-3"
        >
          {business.logoUrl ? (
            <SafeImage
              src={business.logoUrl}
              alt={`${business.companyName} logo`}
              className="h-9 w-9 shrink-0 rounded-lg object-contain"
              eager
            />
          ) : (
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-sm font-bold text-white"
              style={{ backgroundColor: 'var(--site-primary)' }}
              aria-hidden="true"
            >
              {business.companyName.slice(0, 2).toUpperCase()}
            </div>
          )}
          <span className="site-heading truncate text-base font-bold tracking-tight sm:text-lg">
            {business.companyName}
          </span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary site navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`text-sm font-medium transition hover:opacity-80 ${
                isDarkHeader ? 'text-slate-200' : 'text-slate-700'
              }`}
            >
              {item.label}
            </a>
          ))}
          {business.contact.phone || business.contact.email ? (
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, 'contact')}
              className="rounded-lg px-4 py-2 text-sm font-semibold transition hover:opacity-90"
              style={{
                backgroundColor: variant === 'premium' ? 'var(--site-accent)' : 'var(--site-primary)',
                color: variant === 'premium' ? 'var(--site-on-accent)' : 'var(--site-btn-text)',
              }}
            >
              {theme.terminology.ctaPrimary}
            </a>
          ) : null}
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border lg:hidden ${
            isDarkHeader
              ? 'border-white/20 text-white hover:bg-white/10'
              : 'border-slate-200 text-slate-700 hover:bg-slate-100'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen ? (
        <nav
          className={`border-t px-4 py-3 lg:hidden ${
            isDarkHeader ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'
          }`}
          style={{ borderColor: isDarkHeader ? 'rgba(255,255,255,0.12)' : 'var(--site-border)' }}
          aria-label="Mobile site navigation"
        >
          <ul className="space-y-1">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-slate-100/10"
                >
                  {item.label}
                </a>
              </li>
            ))}
            {business.contact.phone || business.contact.email ? (
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="block rounded-lg px-4 py-2.5 text-center text-sm font-semibold"
                  style={{
                    backgroundColor: 'var(--site-primary)',
                    color: 'var(--site-btn-text)',
                  }}
                >
                  {theme.terminology.ctaPrimary}
                </a>
              </li>
            ) : null}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
