"""
Free Google Map Embed Helper (app/utils/map_utils.py)
Owner: Member 3 (Backend & APIs)

CRITICAL RULE (Page 2):
- Do NOT use paid Google Places or Reviews APIs.
- Use only the free Google Maps Embed API or standard Google Maps `<iframe>` fallback.

TODO: What to implement in this file:
1. `normalize_google_map_embed_url(raw_input: str | None) -> str | None`:
   - Return `None` if empty/whitespace.
   - If already a valid Google Maps embed URL (`maps/embed`), return cleaned URL.
   - Otherwise treat as address/place query and build:
     `https://maps.google.com/maps?q={urllib.parse.quote_plus(raw_input)}&t=&z=13&ie=UTF8&iwloc=&output=embed`
"""
