import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Stethoscope,
  Code2,
  Building2,
  UtensilsCrossed,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const JOURNEY_STEPS = [
  { step: '01', title: 'Sign Up & Login', desc: 'Create your secure client account and access your personal website dashboard.' },
  { step: '02', title: 'Business Form & Media', desc: 'Add company info, logo, founder bio, services, stats, reviews, and live Google Map.' },
  { step: '03', title: '4 Industry-Themed Tiers', desc: 'Preview Basic (₹999) to Premium (₹3,999) templates styled live for your industry.' },
  { step: '04', title: 'Simulated Payment', desc: 'Review your order summary and complete a fast sandbox checkout.' },
  { step: '05', title: 'Live Custom URL', desc: 'Immediately receive a unique public link (/site/:slug) ready to share.' },
  { step: '06', title: 'Post-Launch Edits', desc: 'Update text or images anytime from your dashboard without changing your URL.' },
];

const INDUSTRIES = [
  {
    key: 'hospital',
    name: 'Hospital / Healthcare',
    desc: 'Clinical blue & emerald palette, trustworthy typography, and medical service cards.',
    icon: Stethoscope,
    bg: '#e0f2fe',
    color: '#0284c7',
  },
  {
    key: 'it_software',
    name: 'IT & Software',
    desc: 'Modern indigo & cyan theme with crisp tech typography and solution showcases.',
    icon: Code2,
    bg: '#eef2ff',
    color: '#4f46e5',
  },
  {
    key: 'real_estate',
    name: 'Real Estate',
    desc: 'Architectural navy & warm gold accents with editorial serif headings.',
    icon: Building2,
    bg: '#fef3c7',
    color: '#b45309',
  },
  {
    key: 'restaurant',
    name: 'Restaurant & Dining',
    desc: 'Warm crimson & amber palette with expressive display fonts and menu/gallery grids.',
    icon: UtensilsCrossed,
    bg: '#fee2e2',
    color: '#b91c1c',
  },
];

const PRICING_TIERS = [
  { name: 'Basic', price: '₹999', summary: 'Company Info, Logo, About, Services & Contact Footer' },
  { name: 'Standard', price: '₹1,999', summary: 'Basic + Founder Profile, Stats Counters & Free Google Map' },
  { name: 'Professional', price: '₹2,999', summary: 'Standard + Portfolio Showcase, Gallery Grid & Reviews' },
  { name: 'Premium', price: '₹3,999', summary: 'Professional + Enhanced Hero, Visual Polish & Animations', featured: true },
];

function HomePage() {
  const { isAuthenticated } = useAuth();

  return (
    <div>
      <section className="hero-section">
        <div className="container hero-content">
          <span className="badge badge-primary">
            <Sparkles size={14} /> No-Code Multi-Industry Website Builder
          </span>
          <h1 className="hero-title">
            Launch Your Industry-Matched Business Website in Minutes
          </h1>
          <p className="hero-subtitle">
            Enter your business details once, preview 4 fixed price-tiered templates dynamically
            styled for Hospital, IT, Real Estate, or Restaurant, and publish to your own live URL.
          </p>
          <div className="hero-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn btn-primary btn-lg">
                Go to Dashboard <ArrowRight size={18} />
              </Link>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-lg">
                  Get Started Free <ArrowRight size={18} />
                </Link>
                <Link to="/login" className="btn btn-secondary btn-lg">
                  Client Login
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading">
            <h2>6-Step Journey from Sign Up to Live Website</h2>
            <p>Everything you need to create, preview, publish, and update your business site.</p>
          </div>
          <div className="steps-grid">
            {JOURNEY_STEPS.map((item) => (
              <div key={item.step} className="step-card">
                <span className="step-number">{item.step}</span>
                <h3 style={{ margin: '0 0 6px', fontSize: '1.08rem' }}>{item.title}</h3>
                <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-block" style={{ background: '#ffffff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="container">
          <div className="section-heading">
            <h2>Dynamic Industry Themes</h2>
            <p>All 4 templates automatically adapt colors, fonts, icons, and hero visuals to your industry.</p>
          </div>
          <div className="industries-grid">
            {INDUSTRIES.map((ind) => {
              const Icon = ind.icon;
              return (
                <div key={ind.key} className="industry-card">
                  <div className="industry-icon-wrap" style={{ background: ind.bg, color: ind.color }}>
                    <Icon size={26} />
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '1.05rem' }}>{ind.name}</h3>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                    {ind.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-block">
        <div className="container">
          <div className="section-heading">
            <h2>Transparent Fixed Template Tiers</h2>
            <p>Choose the feature level that fits your business—from ₹999 to ₹3,999.</p>
          </div>
          <div className="pricing-preview-grid">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className="card"
                style={{
                  border: tier.featured ? '2px solid var(--primary)' : '1px solid var(--border)',
                }}
              >
                <div className="card-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ margin: 0 }}>{tier.name}</h3>
                    {tier.featured && <span className="badge badge-primary">Popular</span>}
                  </div>
                  <div style={{ fontSize: '1.75rem', fontWeight: 800, margin: '10px 0' }}>
                    {tier.price}
                    <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-light)' }}>
                      /-
                    </span>
                  </div>
                  <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', gap: 8 }}>
                    <CheckCircle2 size={18} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
                    <span>{tier.summary}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
