// import { useEffect } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import {
//   ArrowRight,
//   Check,
//   Globe,
//   Palette,
//   ShieldCheck,
//   Sparkles,
//   Zap,
//   HeartPulse,
//   Code2,
//   Building2,
//   UtensilsCrossed,
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { INDUSTRIES, TEMPLATE_TIERS } from '../data/industries';

// const STEPS = [
//   { num: '01', title: 'Sign Up / Login', desc: 'Create your secure client account and access your dashboard.' },
//   { num: '02', title: 'Business Form', desc: 'Add company info, media uploads, services, stats & map link.' },
//   { num: '03', title: '4 Theme Tiers', desc: 'Preview 4 fixed templates styled dynamically to your industry.' },
//   { num: '04', title: 'Test Payment', desc: 'Complete simulated checkout (₹999 – ₹3,999) in seconds.' },
//   { num: '05', title: 'Custom Link', desc: 'Instantly receive your live public URL at /site/:slug.' },
//   { num: '06', title: 'Edit Details', desc: 'Update text or images anytime—live site updates immediately.' },
// ];

// const INDUSTRY_ICONS = {
//   hospital: HeartPulse,
//   it_software: Code2,
//   real_estate: Building2,
//   restaurant: UtensilsCrossed,
// };

// export default function LandingPage() {
//   const { isAuthenticated } = useAuth();

//   return (
//     <div>
//       {/* Hero */}
//       <section
//         style={{
//           background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #1d4ed8 100%)',
//           color: '#fff',
//           padding: '76px 0 84px',
//         }}
//       >
//         <div className="container" style={{ textAlign: 'center', maxWidth: 820 }}>
//           <div
//             style={{
//               display: 'inline-flex',
//               alignItems: 'center',
//               gap: 8,
//               padding: '6px 14px',
//               borderRadius: 999,
//               background: 'rgba(255,255,255,0.12)',
//               fontSize: '0.85rem',
//               fontWeight: 600,
//               marginBottom: 20,
//             }}
//           >
//             <Sparkles size={15} />
//             Multi-Industry Website Builder Platform
//           </div>
//           <h1
//             style={{
//               fontFamily: 'var(--font-display)',
//               fontSize: 'clamp(2rem, 4.5vw, 3.35rem)',
//               fontWeight: 800,
//               lineHeight: 1.12,
//               margin: '0 0 18px',
//               letterSpacing: '-0.025em',
//             }}
//           >
//             Launch Your Industry-Tailored Business Website Without Code
//           </h1>
//           <p
//             style={{
//               fontSize: '1.1rem',
//               color: 'rgba(255,255,255,0.84)',
//               margin: '0 auto 32px',
//               maxWidth: 640,
//             }}
//           >
//             Enter your business details once, preview 4 fixed price-tiered templates styled
//             automatically for your industry, complete checkout, and go live on a custom URL.
//           </p>
//           <div style={{ display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
//             <Link
//               to={isAuthenticated ? '/dashboard' : '/register'}
//               className="btn btn-primary btn-lg"
//               style={{ background: '#fff', color: '#0f172a' }}
//             >
//               {isAuthenticated ? 'Go to Dashboard' : 'Start Building Free'}
//               <ArrowRight size={18} />
//             </Link>
//             {!isAuthenticated && (
//               <Link
//                 to="/login"
//                 className="btn btn-lg"
//                 style={{
//                   background: 'rgba(255,255,255,0.1)',
//                   color: '#fff',
//                   border: '1px solid rgba(255,255,255,0.28)',
//                 }}
//               >
//                 Client Login
//               </Link>
//             )}
//           </div>
//         </div>
//       </section>

//       {/* Highlights */}
//       <section style={{ padding: '48px 0', borderBottom: '1px solid var(--border)', background: '#fff' }}>
//         <div className="container grid-3">
//           <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
//             <div className="badge badge-primary" style={{ padding: 10, borderRadius: 10 }}>
//               <Palette size={20} />
//             </div>
//             <div>
//               <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>Dynamic Industry Theming</h3>
//               <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
//                 Colors, typography, icons, and hero visuals adapt automatically to Healthcare, IT, Real Estate &amp; more.
//               </p>
//             </div>
//           </div>
//           <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
//             <div className="badge badge-success" style={{ padding: 10, borderRadius: 10 }}>
//               <Globe size={20} />
//             </div>
//             <div>
//               <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>Instant Custom URL</h3>
//               <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
//                 Receive a unique, collision-free public link (<code>/site/:slug</code>) immediately after checkout.
//               </p>
//             </div>
//           </div>
//           <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
//             <div className="badge badge-warning" style={{ padding: 10, borderRadius: 10 }}>
//               <Zap size={20} />
//             </div>
//             <div>
//               <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>Live Post-Launch Editing</h3>
//               <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--text-muted)' }}>
//                 Update services, photos, stats, or contact info from your dashboard with instant live updates.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* 6-Step Journey */}
//       <section style={{ padding: '64px 0' }}>
//         <div className="container">
//           <div style={{ textAlign: 'center', marginBottom: 40 }}>
//             <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', margin: '0 0 8px' }}>
//               How It Works
//             </h2>
//             <p style={{ color: 'var(--text-muted)', margin: 0 }}>
//               From registration to a live, custom-branded business website in 6 simple steps
//             </p>
//           </div>
//           <div className="grid-3">
//             {STEPS.map((s) => (
//               <div key={s.num} className="card">
//                 <div className="card-body">
//                   <span
//                     style={{
//                       display: 'inline-block',
//                       fontSize: '0.78rem',
//                       fontWeight: 800,
//                       color: 'var(--primary)',
//                       background: 'var(--primary-soft)',
//                       padding: '4px 10px',
//                       borderRadius: 6,
//                       marginBottom: 12,
//                     }}
//                   >
//                     STEP {s.num}
//                   </span>
//                   <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem' }}>{s.title}</h3>
//                   <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--text-muted)' }}>{s.desc}</p>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Supported Industries */}
//       <section style={{ padding: '56px 0', background: '#fff', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
//         <div className="container">
//           <div style={{ textAlign: 'center', marginBottom: 36 }}>
//             <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', margin: '0 0 8px' }}>
//               Tailored For Your Industry
//             </h2>
//             <p style={{ color: 'var(--text-muted)', margin: 0 }}>
//               Select your industry once and watch all 4 templates transform immediately
//             </p>
//           </div>
//           <div className="grid-4">
//             {INDUSTRIES.slice(0, 4).map((ind) => {
//               const Icon = INDUSTRY_ICONS[ind.key] || ShieldCheck;
//               return (
//                 <div
//                   key={ind.key}
//                   className="card"
//                   style={{ borderTop: `4px solid ${ind.primaryColor}` }}
//                 >
//                   <div className="card-body">
//                     <div
//                       style={{
//                         width: 42,
//                         height: 42,
//                         borderRadius: 10,
//                         background: ind.softBg,
//                         color: ind.primaryColor,
//                         display: 'grid',
//                         placeItems: 'center',
//                         marginBottom: 12,
//                       }}
//                     >
//                       <Icon size={22} />
//                     </div>
//                     <h3 style={{ margin: '0 0 6px', fontSize: '1.02rem' }}>{ind.label}</h3>
//                     <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--text-muted)' }}>
//                       {ind.badgeText}
//                     </p>
//                   </div>
//                 </div>
//               );
//             })}
//           </div>
//         </div>
//       </section>

//       {/* 4 Pricing Tiers */}
//       <section style={{ padding: '64px 0' }}>
//         <div className="container">
//           <div style={{ textAlign: 'center', marginBottom: 40 }}>
//             <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.85rem', margin: '0 0 8px' }}>
//               4 Fixed Transparent Tiers
//             </h2>
//             <p style={{ color: 'var(--text-muted)', margin: 0 }}>
//               One-time test-mode checkout with instant custom URL generation
//             </p>
//           </div>
//           <div className="grid-4">
//             {TEMPLATE_TIERS.map((tier) => (
//               <div
//                 key={tier.id}
//                 className="card"
//                 style={{
//                   display: 'flex',
//                   flexDirection: 'column',
//                   borderColor: tier.popular ? 'var(--primary)' : 'var(--border)',
//                   boxShadow: tier.popular ? 'var(--shadow-md)' : 'var(--shadow-sm)',
//                 }}
//               >
//                 <div className="card-body" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
//                   <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
//                     <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{tier.tierName}</h3>
//                     {tier.popular && <span className="badge badge-primary">Popular</span>}
//                   </div>
//                   <div style={{ fontSize: '1.85rem', fontWeight: 800, marginBottom: 8 }}>
//                     ₹{tier.price.toLocaleString('en-IN')}/-
//                   </div>
//                   <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 16px' }}>
//                     {tier.tagline}
//                   </p>
//                   <ul
//                     style={{
//                       listStyle: 'none',
//                       padding: 0,
//                       margin: '0 0 20px',
//                       display: 'flex',
//                       flexDirection: 'column',
//                       gap: 8,
//                       flex: 1,
//                     }}
//                   >
//                     {tier.includedFeatures.map((feat) => (
//                       <li
//                         key={feat}
//                         style={{
//                           display: 'flex',
//                           alignItems: 'flex-start',
//                           gap: 8,
//                           fontSize: '0.84rem',
//                           color: 'var(--text-muted)',
//                         }}
//                       >
//                         <Check size={16} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
//                         <span>{feat}</span>
//                       </li>
//                     ))}
//                   </ul>
//                   <Link
//                     to={isAuthenticated ? '/websites/new' : '/register'}
//                     className={`btn ${tier.popular ? 'btn-primary' : 'btn-secondary'}`}
//                     style={{ width: '100%' }}
//                   >
//                     Get Started
//                   </Link>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }


import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

import {
  ArrowRight,
  Check,
  Globe,
  Palette,
  ShieldCheck,
  Sparkles,
  Zap,
  HeartPulse,
  Code2,
  Building2,
  UtensilsCrossed,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import {
  INDUSTRIES,
  TEMPLATE_TIERS,
} from '../data/industries';

const STEPS = [
  {
    num: '01',
    title: 'Sign Up / Login',
    desc: 'Create your secure client account and access your dashboard.',
  },
  {
    num: '02',
    title: 'Business Form',
    desc: 'Add company info, media uploads, services, stats & map link.',
  },
  {
    num: '03',
    title: '4 Theme Tiers',
    desc: 'Preview 4 fixed templates styled dynamically to your industry.',
  },
  {
    num: '04',
    title: 'Test Payment',
    desc: 'Complete simulated checkout (₹999 – ₹3,999) in seconds.',
  },
  {
    num: '05',
    title: 'Custom Link',
    desc: 'Instantly receive your live public URL at /site/:slug.',
  },
  {
    num: '06',
    title: 'Edit Details',
    desc: 'Update text or images anytime—live site updates immediately.',
  },
];

const INDUSTRY_ICONS = {
  hospital: HeartPulse,
  it_software: Code2,
  real_estate: Building2,
  restaurant: UtensilsCrossed,
};

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  const location = useLocation();

  // Navigate smoothly to landing page sections
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (location.hash) {
        const section = document.getElementById(
          location.hash.substring(1)
        );

        section?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      } else {
        window.scrollTo(0, 0);
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [location.hash, location.key]);

  return (
    <div>

      {/* Hero */}
      <section
        id="home"
        style={{
          background:
            'linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #1d4ed8 100%)',
          color: '#fff',
          padding: '76px 0 84px',
        }}
      >
        <div
          className="container"
          style={{
            textAlign: 'center',
            maxWidth: 820,
          }}
        >
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.12)',
              fontSize: '0.85rem',
              fontWeight: 600,
              marginBottom: 20,
            }}
          >
            <Sparkles size={15} />
            Multi-Industry Website Builder Platform
          </div>

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2rem, 4.5vw, 3.35rem)',
              fontWeight: 800,
              lineHeight: 1.12,
              margin: '0 0 18px',
              letterSpacing: '-0.025em',
            }}
          >
            Launch Your Industry-Tailored Business Website
            Without Code
          </h1>

          <p
            style={{
              fontSize: '1.1rem',
              color: 'rgba(255,255,255,0.84)',
              margin: '0 auto 32px',
              maxWidth: 640,
            }}
          >
            Enter your business details once, preview 4
            fixed price-tiered templates styled automatically
            for your industry, complete checkout, and go
            live on a custom URL.
          </p>

          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 14,
              flexWrap: 'wrap',
            }}
          >
            <Link
              to={
                isAuthenticated
                  ? '/dashboard'
                  : '/register'
              }
              className="btn btn-primary btn-lg"
              style={{
                background: '#fff',
                color: '#0f172a',
              }}
            >
              {isAuthenticated
                ? 'Go to Dashboard'
                : 'Start Building Free'}

              <ArrowRight size={18} />
            </Link>

            {!isAuthenticated && (
              <Link
                to="/login"
                className="btn btn-lg"
                style={{
                  background: 'rgba(255,255,255,0.1)',
                  color: '#fff',
                  border:
                    '1px solid rgba(255,255,255,0.28)',
                }}
              >
                Client Login
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        style={{
          padding: '48px 0',
          borderBottom: '1px solid var(--border)',
          background: 'var(--surface)',
        }}
      >
        <div className="container grid-3">

          <div
            style={{
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <div
              className="badge badge-primary"
              style={{ padding: 10, borderRadius: 10 }}
            >
              <Palette size={20} />
            </div>

            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>
                Dynamic Industry Theming
              </h3>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                }}
              >
                Colors, typography, icons, and hero visuals
                adapt automatically to Healthcare, IT,
                Real Estate &amp; more.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <div
              className="badge badge-success"
              style={{ padding: 10, borderRadius: 10 }}
            >
              <Globe size={20} />
            </div>

            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>
                Instant Custom URL
              </h3>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                }}
              >
                Receive a unique, collision-free public link
                (<code>/site/:slug</code>) immediately after checkout.
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: 14,
              alignItems: 'flex-start',
            }}
          >
            <div
              className="badge badge-warning"
              style={{ padding: 10, borderRadius: 10 }}
            >
              <Zap size={20} />
            </div>

            <div>
              <h3 style={{ margin: '0 0 4px', fontSize: '1rem' }}>
                Live Post-Launch Editing
              </h3>

              <p
                style={{
                  margin: 0,
                  fontSize: '0.88rem',
                  color: 'var(--text-muted)',
                }}
              >
                Update services, photos, stats, or contact
                info from your dashboard with instant live
                updates.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* How It Works */}
      <section
        id="how-it-works"
        style={{ padding: '64px 0' }}
      >
        <div className="container">

          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.85rem',
                margin: '0 0 8px',
              }}
            >
              How It Works
            </h2>

            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              From registration to a live, custom-branded
              business website in 6 simple steps
            </p>
          </div>

          <div className="grid-3">
            {STEPS.map((s) => (
              <div key={s.num} className="card">

                <div className="card-body">

                  <span
                    style={{
                      display: 'inline-block',
                      fontSize: '0.78rem',
                      fontWeight: 800,
                      color: 'var(--primary)',
                      background: 'var(--primary-soft)',
                      padding: '4px 10px',
                      borderRadius: 6,
                      marginBottom: 12,
                    }}
                  >
                    STEP {s.num}
                  </span>

                  <h3
                    style={{
                      margin: '0 0 6px',
                      fontSize: '1.05rem',
                    }}
                  >
                    {s.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      fontSize: '0.9rem',
                      color: 'var(--text-muted)',
                    }}
                  >
                    {s.desc}
                  </p>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Supported Industries */}
      <section
        id="industries"
        style={{
          padding: '56px 0',
          background: 'var(--surface)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">

          <div style={{ textAlign: 'center', marginBottom: 36 }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.85rem',
                margin: '0 0 8px',
              }}
            >
              Tailored For Your Industry
            </h2>

            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              Select your industry once and watch all 4
              templates transform immediately
            </p>
          </div>

          <div className="grid-4">
            {INDUSTRIES.slice(0, 4).map((ind) => {
              const Icon =
                INDUSTRY_ICONS[ind.key] || ShieldCheck;

              return (
                <div
                  key={ind.key}
                  className="card"
                  style={{
                    borderTop: `4px solid ${ind.primaryColor}`,
                  }}
                >
                  <div className="card-body">

                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 10,
                        background: ind.softBg,
                        color: ind.primaryColor,
                        display: 'grid',
                        placeItems: 'center',
                        marginBottom: 12,
                      }}
                    >
                      <Icon size={22} />
                    </div>

                    <h3
                      style={{
                        margin: '0 0 6px',
                        fontSize: '1.02rem',
                      }}
                    >
                      {ind.label}
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.84rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {ind.badgeText}
                    </p>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Pricing */}
      <section
        id="pricing"
        style={{ padding: '64px 0' }}
      >
        <div className="container">

          <div style={{ textAlign: 'center', marginBottom: 40 }}>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.85rem',
                margin: '0 0 8px',
              }}
            >
              4 Fixed Transparent Tiers
            </h2>

            <p style={{ color: 'var(--text-muted)', margin: 0 }}>
              One-time test-mode checkout with instant
              custom URL generation
            </p>
          </div>

          <div className="grid-4">
            {TEMPLATE_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="card"
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  borderColor: tier.popular
                    ? 'var(--primary)'
                    : 'var(--border)',
                  boxShadow: tier.popular
                    ? 'var(--shadow-md)'
                    : 'var(--shadow-sm)',
                }}
              >
                <div
                  className="card-body"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    flex: 1,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <h3
                      style={{
                        margin: 0,
                        fontSize: '1.1rem',
                      }}
                    >
                      {tier.tierName}
                    </h3>

                    {tier.popular && (
                      <span className="badge badge-primary">
                        Popular
                      </span>
                    )}
                  </div>

                  <div
                    style={{
                      fontSize: '1.85rem',
                      fontWeight: 800,
                      marginBottom: 8,
                    }}
                  >
                    ₹{tier.price.toLocaleString('en-IN')}/-
                  </div>

                  <p
                    style={{
                      fontSize: '0.85rem',
                      color: 'var(--text-muted)',
                      margin: '0 0 16px',
                    }}
                  >
                    {tier.tagline}
                  </p>

                  <ul
                    style={{
                      listStyle: 'none',
                      padding: 0,
                      margin: '0 0 20px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 8,
                      flex: 1,
                    }}
                  >
                    {tier.includedFeatures.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                          fontSize: '0.84rem',
                          color: 'var(--text-muted)',
                        }}
                      >
                        <Check
                          size={16}
                          color="var(--success)"
                          style={{
                            flexShrink: 0,
                            marginTop: 2,
                          }}
                        />

                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    to={
                      isAuthenticated
                        ? '/websites/new'
                        : '/register'
                    }
                    className={`btn ${
                      tier.popular
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }`}
                    style={{ width: '100%' }}
                  >
                    Get Started
                  </Link>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}