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