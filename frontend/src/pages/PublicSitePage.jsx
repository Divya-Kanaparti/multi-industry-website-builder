// import { useEffect, useState } from 'react';
// import { useParams, Link } from 'react-router-dom';
// import { Lock, Globe } from 'lucide-react';
// import { publicApi } from '../api/endpoints';

// export default function PublicSitePage() {
//   const { slug } = useParams();
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [notPublished, setNotPublished] = useState(false);

//   useEffect(() => {
//     let cancelled = false;
//     (async () => {
//       setLoading(true);
//       setNotPublished(false);
//       try {
//         const res = await publicApi.getSiteBySlug(slug);
//         if (!cancelled) {
//           setData(res);
//         }
//       } catch {
//         if (!cancelled) {
//           setNotPublished(true);
//         }
//       } finally {
//         if (!cancelled) setLoading(false);
//       }
//     })();
//     return () => {
//       cancelled = true;
//     };
//   }, [slug]);

//   if (loading) {
//     return (
//       <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24 }}>
//         <div style={{ textAlign: 'center' }}>
//           <div className="spinner spinner-dark" style={{ margin: '0 auto 12px', width: 32, height: 32 }} />
//           <p style={{ color: 'var(--text-muted)' }}>Loading website...</p>
//         </div>
//       </div>
//     );
//   }

//   if (notPublished || !data?.website) {
//     return (
//       <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: 'var(--bg)' }}>
//         <div className="card" style={{ maxWidth: 460, width: '100%', textAlign: 'center' }}>
//           <div className="card-body" style={{ padding: '40px 28px' }}>
//             <div
//               style={{
//                 width: 56,
//                 height: 56,
//                 borderRadius: '50%',
//                 background: 'var(--warning-soft)',
//                 color: 'var(--warning)',
//                 display: 'grid',
//                 placeItems: 'center',
//                 margin: '0 auto 16px',
//               }}
//             >
//               <Lock size={26} />
//             </div>
//             <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.45rem', margin: '0 0 8px' }}>
//               Website Not Published
//             </h1>
//             <p style={{ color: 'var(--text-muted)', margin: '0 0 24px', fontSize: '0.92rem' }}>
//               The site at <code>/site/{slug}</code> is either unpublished, awaiting payment, or does not exist.
//             </p>
//             <Link to="/" className="btn btn-primary">
//               Go to SiteForge Home
//             </Link>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   const { website, template } = data;

//   return (
//     <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: 'var(--bg)' }}>
//       <div className="card" style={{ maxWidth: 640, width: '100%' }}>
//         <div className="card-body" style={{ padding: 32, textAlign: 'center' }}>
//           <div
//             style={{
//               width: 56,
//               height: 56,
//               borderRadius: '50%',
//               background: 'var(--primary-soft)',
//               color: 'var(--primary)',
//               display: 'grid',
//               placeItems: 'center',
//               margin: '0 auto 16px',
//             }}
//           >
//             <Globe size={26} />
//           </div>
//           <span className="badge badge-success" style={{ marginBottom: 12 }}>
//             Published ({template?.tierName || website.selectedTemplateId || 'Standard'} Tier)
//           </span>
//           <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.65rem', margin: '0 0 8px' }}>
//             {website.companyName}
//           </h1>
//           <p style={{ color: 'var(--text-muted)', margin: '0 0 18px' }}>{website.tagline}</p>
//           <p style={{ fontSize: '0.88rem', color: 'var(--text-subtle)', margin: '0 0 20px' }}>
//             Public route <code>/site/{slug}</code> is connected and serving published data.
//             Mount the teammate&apos;s template renderer component here to display the full themed site.
//           </p>
//           <Link to="/" className="btn btn-secondary">
//             Back to Platform
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';

import { publicApi } from '../api/endpoints';

import TemplateRenderer from
  '../template-engine/templates/TemplateRenderer';


export default function PublicSitePage() {

  const { slug } = useParams();

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {

    let cancelled = false;

    async function loadWebsite() {

      setLoading(true);
      setError(null);
      setData(null);

      try {

        const response =
          await publicApi.getSiteBySlug(slug);

        if (!cancelled) {
          setData(response);
        }

      } catch (err) {

        if (!cancelled) {
          setError(err);
        }

      } finally {

        if (!cancelled) {
          setLoading(false);
        }

      }
    }

    loadWebsite();

    return () => {
      cancelled = true;
    };

  }, [slug]);


  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center'
      }}>

        <div style={{ textAlign: 'center' }}>

          <div
            className="spinner spinner-dark"
            style={{
              margin: '0 auto 12px',
              width: 32,
              height: 32
            }}
          />

          <p>Loading website...</p>

        </div>

      </div>
    );
  }


  if (
    error ||
    !data?.website ||
    data.published !== true ||
    !data.template
  ) {

    const unavailable =
      error && error.status !== 404;

    return (
      <div style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        background: 'var(--bg)'
      }}>

        <div
          className="card"
          style={{
            width: '100%',
            maxWidth: 460,
            textAlign: 'center'
          }}
        >

          <div
            className="card-body"
            style={{ padding: 32 }}
          >

            {unavailable
              ? <AlertCircle size={40} />
              : <Lock size={40} />
            }

            <h1 style={{
              fontSize: '1.5rem',
              margin: '16px 0'
            }}>
              {unavailable
                ? 'Website Temporarily Unavailable'
                : 'Website Not Published'
              }
            </h1>

            <p>
              {unavailable
                ? 'Unable to load this website. Please try again later.'
                : 'This website is unpublished or does not exist.'
              }
            </p>

            <Link
              to="/"
              className="btn btn-primary"
            >
              Go to SiteForge Home
            </Link>

          </div>

        </div>

      </div>
    );
  }


  return (
    <TemplateRenderer
      business={data.website}
      template={data.template}
      theme={
        data.industry_theme ||
        data.industryTheme ||
        null
      }
      mode="public"
    />
  );
}