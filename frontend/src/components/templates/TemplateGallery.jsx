/**
 * 4 Fixed Industry-Themed Template Gallery (src/components/templates/TemplateGallery.jsx)
 * Owner: Member 2 (Templates & Theming)
 *
 * TODO: What to implement in this file:
 * 1. Load client's saved `BusinessProfile` and call `websiteService.getThemeByIndustry(website.industry)`
 *    to fetch the industry theme + the 4 fixed templates.
 * 2. Display EXACTLY 4 fixed template cards styled dynamically to match `website.industry`:
 *    - Basic (₹999/-)
 *    - Standard (₹1,999/-)
 *    - Professional (₹2,999/-)
 *    - Premium (₹3,999/-)
 * 3. Below every template card, display the price and included features checklist matching the Step 3 matrix.
 * 4. On each card provide:
 *    - **Preview** button -> opens `<TemplatePreviewModal />` rendering that tier with the client's actual data & industry theme.
 *    - **Select & Pay** button -> opens `<CheckoutModal />` with order summary.
 * 5. Ensure mobile & desktop responsiveness.
 */
