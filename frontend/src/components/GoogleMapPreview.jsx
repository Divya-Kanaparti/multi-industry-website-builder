import { MapPin } from 'lucide-react';

export function buildFreeGoogleMapEmbedUrl(input) {
  const raw = (input || '').trim();
  if (!raw) return '';

  // Extract src if user pasted a full <iframe src="..."> snippet
  const iframeSrcMatch = raw.match(/src=["']([^"']+)["']/i);
  const candidate = iframeSrcMatch ? iframeSrcMatch[1] : raw;

  if (candidate.includes('google.com/maps/embed') || candidate.includes('output=embed')) {
    return candidate;
  }

  // If user pasted a standard Google Maps share link, extract query or place
  try {
    if (candidate.startsWith('http://') || candidate.startsWith('https://')) {
      const url = new URL(candidate);
      const qParam = url.searchParams.get('q') || url.searchParams.get('query');
      if (qParam) {
        return `https://maps.google.com/maps?q=${encodeURIComponent(qParam)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      }
      const placeMatch = url.pathname.match(/\/place\/([^/]+)/);
      if (placeMatch) {
        const placeName = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        return `https://maps.google.com/maps?q=${encodeURIComponent(placeName)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
      }
    }
  } catch {
    // Fall back to treating input as a plain address/location query
  }

  return `https://maps.google.com/maps?q=${encodeURIComponent(candidate)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
}

export default function GoogleMapPreview({ locationInput, height = 260 }) {
  const embedUrl = buildFreeGoogleMapEmbedUrl(locationInput);

  if (!embedUrl) {
    return (
      <div
        style={{
          height,
          borderRadius: 'var(--radius-sm)',
          border: '1px dashed var(--border-strong)',
          background: 'var(--surface-muted)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          color: 'var(--text-subtle)',
          padding: 20,
          textAlign: 'center',
        }}
      >
        <MapPin size={24} />
        <div style={{ fontSize: '0.88rem', fontWeight: 500 }}>
          Enter a Google Maps link or business address to see a live free map preview
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        borderRadius: 'var(--radius-sm)',
        overflow: 'hidden',
        border: '1px solid var(--border)',
        background: 'var(--surface-muted)',
      }}
    >
      <iframe
        title="Google Map Location Preview"
        src={embedUrl}
        width="100%"
        height={height}
        style={{ border: 0, display: 'block' }}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
