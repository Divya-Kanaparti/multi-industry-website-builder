"""
Seed Script: 4 Fixed Price-Tiered Templates (app/seeds/seed_templates.py)
Owner: Member 4 (Database & Deployment)

TODO: What to implement in this file:
1. Upsert (insert if missing, update if exists) the exact 4 fixed templates in MySQL `templates` table:
   - `Basic` (₹999): Company Info, Logo, Tagline & About; Services & Contact Footer; Industry-Specific Theme.
   - `Standard` (₹1,999): Basic + Founder Profile, Stats Counters, Live Free Google Map Embed.
   - `Professional` (₹2,999): Standard + Portfolio Showcase, Image Gallery Grid & Client Reviews.
   - `Premium` (₹3,999): Professional + Enhanced Hero Layout, Visual Polish & Smooth Animations.
2. Define `seed_templates(db: Session)` function.
"""
