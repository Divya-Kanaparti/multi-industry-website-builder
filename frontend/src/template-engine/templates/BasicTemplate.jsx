import React from 'react';
import SiteNavbar from './sections/SiteNavbar';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import ContactSection from './sections/ContactSection';
import SiteFooter from './sections/SiteFooter';

export default function BasicTemplate({ business, theme, features, mode = 'public' }) {
  const navItems = [];
  if (features.about && business.aboutCompany) navItems.push({ id: 'about', label: 'About' });
  if (features.services && business.services.length > 0) {
    navItems.push({ id: 'services', label: 'Services' });
  }
  if (features.contact && (business.contact.phoneHref || business.contact.emailHref || business.contact.address)) {
    navItems.push({ id: 'contact', label: 'Contact' });
  }

  return (
    <div className="site-root min-h-full">
      <SiteNavbar business={business} theme={theme} navItems={navItems} variant="basic" mode={mode} />
      <main>
        <HeroSection business={business} theme={theme} variant="basic" hasPortfolio={false} animate={false} />
        {features.about ? <AboutSection business={business} theme={theme} variant="basic" /> : null}
        {features.services ? (
          <ServicesSection services={business.services} theme={theme} variant="basic" animate={false} />
        ) : null}
        {features.contact ? <ContactSection business={business} theme={theme} /> : null}
      </main>
      <SiteFooter business={business} navItems={navItems} showBackToTop={false} mode={mode} />
    </div>
  );
}
