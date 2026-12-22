/**
 * Multi-Section Business Details Form (src/components/form/BusinessDetailsForm.jsx)
 * Owner: Member 1 (Platform Frontend)
 *
 * TODO: What to implement in this file:
 * 1. Clean tabbed OR step-by-step wizard covering all 6 required sections (Step 2):
 *    - Tab 1: `CompanyInfoSection`
 *    - Tab 2: `BrandingFounderSection`
 *    - Tab 3: `GalleryServicesPortfolioSection`
 *    - Tab 4: `BusinessStatsSection`
 *    - Tab 5: `ReviewsMapSection`
 *    - Tab 6: `ContactDetailsSection`
 * 2. Support BOTH Create mode (`POST /api/website`) and Post-Publish Edit mode (`PUT /api/website/:id` for Step 6):
 *    - Pre-fill form fields when editing an existing `BusinessProfile`.
 * 3. Validate required fields before allowing Save & Proceed to Templates.
 * 4. On Save:
 *    - If creating/updating before publish -> redirect to `/templates` to preview 4 industry-themed tiers.
 *    - If editing a published site (Step 6) -> save via `PUT /api/website/:id` and show link to view updated live `/site/:slug`.
 */
