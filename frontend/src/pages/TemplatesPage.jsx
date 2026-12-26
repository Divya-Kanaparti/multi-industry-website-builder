// import { useEffect, useState } from 'react';
// import { useParams, useNavigate, Link } from 'react-router-dom';
// import { Eye, ArrowRight, Check, ArrowLeft, AlertCircle } from 'lucide-react';
// import { websiteApi, themesApi, templatesApi } from '../api/endpoints';
// import { getIndustryTheme, TEMPLATE_TIERS } from '../data/industries';
// import TemplatePreviewModal from '../components/TemplatePreviewModal';

// export default function TemplatesPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();

//   const [website, setWebsite] = useState(null);
//   const [tiers, setTiers] = useState(TEMPLATE_TIERS);
//   const [previewTier, setPreviewTier] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setError('');
//       try {
//         const site = await websiteApi.getById(id);
//         if (cancelled) return;
//         setWebsite(site);
//         try {
//           const [tplRes, themeRes] = await Promise.allSettled([
//             templatesApi.list(),
//             themesApi.getByIndustry(site.industry),
//           ]);
//           const list =
//             (tplRes.status === 'fulfilled' && Array.isArray(tplRes.value) && tplRes.value) ||
//             (tplRes.status === 'fulfilled' && Array.isArray(tplRes.value?.templates) && tplRes.value.templates) ||
//             (themeRes.status === 'fulfilled' && Array.isArray(themeRes.value?.templates) && themeRes.value.templates);
//           if (!cancelled && list && list.length) {
//             setTiers(list);
//           }
//         } catch {
//           // Fall back to default tier metadata if endpoints are not yet reachable
//         }
//       } catch (err) {
//         if (!cancelled) setError(err.message || 'Could not load website.');
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [id]);

//   const handleSelect = (tierId) => {
//     navigate(`/websites/${id}/checkout?template=${tierId}`);
//   };

//   if (loading) {
//     return (
//       <div className="page-shell">
//         <div className="container" style={{ textAlign: 'center', padding: '80px 20px' }}>
//           <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 28, height: 28 }} />
//           <p style={{ color: 'var(--text-muted)' }}>Loading template tiers...</p>
//         </div>
//       </div>
//     );
//   }

//   if (error || !website) {
//     return (
//       <div className="page-shell">
//         <div className="container" style={{ maxWidth: 640 }}>
//           <div className="alert alert-danger">
//             <AlertCircle size={18} />
//             <span>{error || 'Website not found.'}</span>
//           </div>
//           <Link to="/dashboard" className="btn btn-secondary" style={{ marginTop: 16 }}>
//             Back to Dashboard
//           </Link>
//         </div>
//       </div>
//     );
//   }

//   const theme = getIndustryTheme(website.industry);

//   return (
//     <div className="page-shell">
//       <div className="container">
//         <Link
//           to="/dashboard"
//           style={{
//             display: 'inline-flex',
//             alignItems: 'center',
//             gap: 6,
//             fontSize: '0.875rem',
//             color: 'var(--text-muted)',
//             marginBottom: 10,
//           }}
//         >
//           <ArrowLeft size={15} /> Back to Dashboard
//         </Link>

//         <div style={{ marginBottom: 28 }}>
//           <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap', marginBottom: 6 }}>
//             <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.75rem', margin: 0 }}>
//               Select Template Tier
//             </h1>
//             <span className="badge" style={{ background: theme.softBg, color: theme.primaryColor }}>
//               {theme.label}
//             </span>
//           </div>
//           <p style={{ margin: 0, color: 'var(--text-muted)' }}>
//             Choose a plan for <strong>{website.companyName}</strong>. Use Live Preview to inspect a tier
//             before proceeding to checkout.
//           </p>
//         </div>

//         <div className="grid-4">
//           {tiers.map((tier) => (
//             <div
//               key={tier.id}
//               className="card"
//               style={{
//                 display: 'flex',
//                 flexDirection: 'column',
//                 borderColor: tier.popular ? 'var(--primary)' : 'var(--border)',
//               }}
//             >
//               <div className="card-body" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
//                   <h2 style={{ margin: 0, fontSize: '1.15rem' }}>{tier.tierName}</h2>
//                   {tier.popular && <span className="badge badge-primary">Popular</span>}
//                 </div>

//                 <div style={{ fontSize: '1.75rem', fontWeight: 800, marginBottom: 6 }}>
//                   ₹{tier.price.toLocaleString('en-IN')}/-
//                 </div>
//                 <p style={{ margin: '0 0 16px', fontSize: '0.84rem', color: 'var(--text-muted)' }}>
//                   {tier.tagline}
//                 </p>

//                 <ul
//                   style={{
//                     listStyle: 'none',
//                     padding: 0,
//                     margin: '0 0 20px',
//                     display: 'flex',
//                     flexDirection: 'column',
//                     gap: 8,
//                     flex: 1,
//                   }}
//                 >
//                   {tier.includedFeatures.map((feat) => (
//                     <li
//                       key={feat}
//                       style={{
//                         display: 'flex',
//                         alignItems: 'flex-start',
//                         gap: 8,
//                         fontSize: '0.83rem',
//                         color: 'var(--text-muted)',
//                       }}
//                     >
//                       <Check size={15} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} />
//                       <span>{feat}</span>
//                     </li>
//                   ))}
//                 </ul>

//                 <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
//                   <button
//                     type="button"
//                     className="btn btn-secondary"
//                     onClick={() => setPreviewTier(tier)}
//                   >
//                     <Eye size={15} />
//                     Live Preview
//                   </button>
//                   <button
//                     type="button"
//                     className="btn btn-primary"
//                     onClick={() => handleSelect(tier.id)}
//                   >
//                     Select {tier.tierName}
//                     <ArrowRight size={15} />
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <TemplatePreviewModal
//         website={website}
//         tier={previewTier}
//         onClose={() => setPreviewTier(null)}
//         onSelect={handleSelect}
//       />
//     </div>
//   );
// }


import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Eye, ArrowRight, Check, ArrowLeft, AlertCircle } from 'lucide-react';

import { websiteApi, themesApi } from '../api/endpoints';
import { getIndustryTheme, TEMPLATE_TIERS } from '../data/industries';
import TemplatePreviewModal from '../components/TemplatePreviewModal';

export default function TemplatesPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [website, setWebsite] = useState(null);
  const [tiers, setTiers] = useState([]);
  const [industryTheme, setIndustryTheme] = useState(null);
  const [previewTier, setPreviewTier] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch business profile, industry theme and templates
  useEffect(() => {
    let cancelled = false;

    const loadTemplates = async () => {
      setLoading(true);
      setError('');
      setPreviewTier(null);

      try {
        const site = await websiteApi.getById(id);

        const themeData = await themesApi.getByIndustry(
          site.industry
        );

        if (
          !Array.isArray(themeData.templates) ||
          themeData.templates.length !== 4 ||
          themeData.templates.some(
            (item) =>
              !Number.isInteger(item.id) ||
              item.id < 1 ||
              !Number.isFinite(item.price)
          )
        ) {
          throw new Error(
            'The backend template catalog is not configured correctly.'
          );
        }

        // Preserve frontend display metadata while using
        // actual backend IDs, prices and included features.
        const mergedTiers = themeData.templates.map(
          (backendTier) => {
            const localTier = TEMPLATE_TIERS.find(
              (item) =>
                item.tierName.toLowerCase() ===
                backendTier.tierName.toLowerCase()
            );

            return {
              ...localTier,
              ...backendTier,
              tagline: localTier?.tagline || '',
            };
          }
        );

        if (cancelled) return;

        setWebsite(site);
        setIndustryTheme(themeData.industry_theme);
        setTiers(mergedTiers);

      } catch (err) {
        if (!cancelled) {
          setError(
            err.message ||
              'Could not load website templates.'
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadTemplates();

    return () => {
      cancelled = true;
    };
  }, [id]);

  // Navigate using actual backend template ID
  const handleSelect = (tierId) => {
    const selectedTier = tiers.find(
      (tier) => String(tier.id) === String(tierId)
    );

    if (!selectedTier) {
      setError('Please select a valid template.');
      return;
    }

    navigate(
      `/websites/${id}/checkout?template=${selectedTier.id}`
    );
  };

  // Loading state
  if (loading) {
    return (
      <div className="page-shell">
        <div
          className="container"
          style={{
            textAlign: 'center',
            padding: '80px 20px',
          }}
        >
          <div
            className="spinner spinner-dark"
            style={{
              margin: '0 auto 12px',
              width: 28,
              height: 28,
            }}
          />

          <p style={{ color: 'var(--text-muted)' }}>
            Loading template tiers...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error || !website) {
    return (
      <div className="page-shell">
        <div
          className="container"
          style={{ maxWidth: 640 }}
        >
          <div className="alert alert-danger">
            <AlertCircle size={18} />

            <span>{error || 'Website not found.'}</span>
          </div>

          <Link
            to="/dashboard"
            className="btn btn-secondary"
            style={{ marginTop: 16 }}
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  // Preserve platform-level styling
  const theme = getIndustryTheme(website.industry);

  return (
    <div className="page-shell">
      <div className="container">

        <Link
          to="/dashboard"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            fontSize: '0.875rem',
            color: 'var(--text-muted)',
            marginBottom: 10,
          }}
        >
          <ArrowLeft size={15} />
          Back to Dashboard
        </Link>

        <div style={{ marginBottom: 28 }}>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              flexWrap: 'wrap',
              marginBottom: 6,
            }}
          >
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.75rem',
                margin: 0,
              }}
            >
              Select Template Tier
            </h1>

            <span
              className="badge"
              style={{
                background: theme.softBg,
                color: theme.primaryColor,
              }}
            >
              {theme.label}
            </span>
          </div>

          <p
            style={{
              margin: 0,
              color: 'var(--text-muted)',
            }}
          >
            Choose a plan for{' '}
            <strong>{website.companyName}</strong>.
            Use Live Preview to inspect a tier before
            proceeding to checkout.
          </p>
        </div>

        {/* Four pricing cards */}
        <div className="grid-4">

          {tiers.map((tier) => (
            <div
              key={tier.id}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                borderColor: tier.popular
                  ? 'var(--primary)'
                  : 'var(--border)',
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
                  <h2
                    style={{
                      margin: 0,
                      fontSize: '1.15rem',
                    }}
                  >
                    {tier.tierName}
                  </h2>

                  {tier.popular && (
                    <span className="badge badge-primary">
                      Popular
                    </span>
                  )}
                </div>

                {/* Backend price */}
                <div
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: 800,
                    marginBottom: 6,
                  }}
                >
                  ₹{tier.price.toLocaleString('en-IN')}/-
                </div>

                <p
                  style={{
                    margin: '0 0 16px',
                    fontSize: '0.84rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  {tier.tagline}
                </p>

                {/* Backend included features */}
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
                        fontSize: '0.83rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <Check
                        size={15}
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

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => setPreviewTier(tier)}
                  >
                    <Eye size={15} />
                    Live Preview
                  </button>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={() => handleSelect(tier.id)}
                  >
                    Select {tier.tierName}
                    <ArrowRight size={15} />
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Bharat's template preview integration */}
      <TemplatePreviewModal
        website={website}
        tier={previewTier}
        industryTheme={industryTheme}
        onClose={() => setPreviewTier(null)}
        onSelect={handleSelect}
      />
    </div>
  );
}