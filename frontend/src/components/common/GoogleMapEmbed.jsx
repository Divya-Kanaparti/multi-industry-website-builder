/**
 * Free Google Map Embed Widget (src/components/common/GoogleMapEmbed.jsx)
 * Owner: Member 1 (Platform Frontend)
 *
 * CRITICAL RULE (Page 2):
 * - Do NOT use paid Google Places or Reviews APIs!
 * - Use only the free Google Maps Embed API or a standard Google Maps embed `<iframe>` fallback
 *   so the map renders cleanly in both the form preview AND Standard/Pro/Premium published sites.
 *
 * TODO: What to implement in this file:
 * 1. Accept `mapLinkOrAddress` prop (either a Google Maps URL/embed URL or a street address string).
 * 2. Derive a safe `embedSrc` URL:
 *    - If already `maps/embed`, use it directly.
 *    - Otherwise convert to `https://maps.google.com/maps?q=${encodeURIComponent(mapLinkOrAddress)}&t=&z=13&ie=UTF8&iwloc=&output=embed`.
 * 3. If empty, show a helpful placeholder message instead of a broken iframe.
 * 4. Render responsive `<iframe>` with `loading="lazy"`, `referrerPolicy="no-referrer-when-downgrade"`, and rounded border.
 */
