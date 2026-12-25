import React from 'react';
import SiteNavbar from './sections/SiteNavbar';
import HeroSection from './sections/HeroSection';
import StatisticsSection from './sections/StatisticsSection';
import AboutSection from './sections/AboutSection';
import ServicesSection from './sections/ServicesSection';
import FounderSection from './sections/FounderSection';
import PortfolioSection from './sections/PortfolioSection';
import GallerySection from './sections/GallerySection';
import TestimonialsSection from './sections/TestimonialsSection';
import MapSection from './sections/MapSection';
import ContactSection from './sections/ContactSection';
import SiteFooter from './sections/SiteFooter';

export default function PremiumTemplate({ business, theme, features, mode = 'public' }) {
  const isThumbnail = mode === 'thumbnail';
  const shouldAnimate = Boolean(features.premiumAnimations) && !isThumbnail;

  const navItems = [];
  if (features.about && business.aboutCompany) navItems.push({ id: 'about', label: 'About' });
  if (features.services && business.services.length > 0) {
    navItems.push({ id: 'services', label: 'Services' });
  }
  if (features.portfolio && business.portfolio.length > 0) {
    navItems.push({ id: 'portfolio', label: 'Portfolio' });
  }
  if (features.gallery && business.gallery.length > 0) {
    navItems.push({ id: 'gallery', label: 'Gallery' });
  }
  if (features.reviews && business.reviews.length > 0) {
    navItems.push({ id: 'reviews', label: 'Reviews' });
  }
  if (features.contact && (business.contact.phoneHref || business.contact.emailHref || business.contact.address)) {
    navItems.push({ id: 'contact', label: 'Contact' });
  }

  return (
    <div className="site-root min-h-full">
      <SiteNavbar business={business} theme={theme} navItems={navItems} variant="premium" mode={mode} />
      <main>
        <HeroSection
          business={business}
          theme={theme}
          variant="premium"
          hasPortfolio={Boolean(features.portfolio)}
          animate={shouldAnimate}
        />
        {features.statistics ? (
          <StatisticsSection stats={business.stats} theme={theme} animate={shouldAnimate} />
        ) : null}
        {features.about ? <AboutSection business={business} theme={theme} variant="premium" /> : null}
        {features.services ? (
          <ServicesSection
            services={business.services}
            theme={theme}
            variant="premium"
            animate={shouldAnimate}
          />
        ) : null}
        {features.founder ? <FounderSection business={business} theme={theme} /> : null}
        {features.portfolio ? (
          <PortfolioSection
            portfolio={business.portfolio}
            theme={theme}
            isDemo={business.isDemo}
            variant="premium"
          />
        ) : null}
        {features.gallery && !isThumbnail ? (
          <GallerySection
            gallery={business.gallery}
            theme={theme}
            variant="premium"
            mode={mode}
          />
        ) : null}
        {features.reviews ? <TestimonialsSection reviews={business.reviews} theme={theme} /> : null}
        {features.maps && !isThumbnail ? (
          <MapSection contact={business.contact} companyName={business.companyName} theme={theme} />
        ) : null}
        {features.contact ? <ContactSection business={business} theme={theme} /> : null}
      </main>
      <SiteFooter business={business} navItems={navItems} showBackToTop={!isThumbnail} mode={mode} />
    </div>
  );
}
