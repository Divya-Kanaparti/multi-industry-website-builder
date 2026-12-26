import React from 'react';
import { MapPin } from 'lucide-react';

function deriveEmbedUrl(input) {
  if (!input || !input.trim()) return '';
  const trimmed = input.trim();

  // If user already pasted a Google Maps embed URL, use it directly
  if (trimmed.includes('google.com/maps/embed') || trimmed.includes('output=embed')) {
    return trimmed;
  }

  // Otherwise use the free standard Google Maps iframe query fallback (no paid API key needed)
  return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

function GoogleMapEmbed({ mapLinkOrAddress, title = 'Business Location Map' }) {
  const embedSrc = deriveEmbedUrl(mapLinkOrAddress);

  if (!embedSrc) {
    return (
      <div className="map-placeholder">
        <MapPin size={26} style={{ margin: '0 auto 8px', opacity: 0.6 }} />
        <p style={{ margin: 0, fontSize: '0.9rem' }}>
          Enter a Google Maps link or business address above to see a live free map preview.
        </p>
      </div>
    );
  }

  return (
    <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: '1px solid var(--border)' }}>
      <iframe
        title={title}
        src={embedSrc}
        className="map-embed-frame"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </div>
  );
}

export default GoogleMapEmbed;
