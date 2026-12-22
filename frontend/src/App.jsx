/**
 * Main Router & Layout (src/App.jsx)
 * Owner: Member 1 (Platform Frontend) & Member 2 (Templates & Theming)
 *
 * TODO: What to implement in this file:
 * 1. Configure client-side routes using `Routes` and `Route`:
 *    - `/`               -> `<HomePage />` (Public landing page)
 *    - `/register`       -> `<RegisterPage />` (Step 1: Sign Up)
 *    - `/login`          -> `<LoginPage />` (Step 1: Login)
 *    - `/dashboard`      -> `<ProtectedRoute><DashboardPage /></ProtectedRoute>` (Client dashboard + Edit trigger)
 *    - `/builder`        -> `<ProtectedRoute><BusinessDetailsForm /></ProtectedRoute>` (Step 2: Create/Edit Business Form)
 *    - `/templates`      -> `<ProtectedRoute><TemplateGallery /></ProtectedRoute>` (Step 3 & 4: 4 Industry Tiers + Checkout)
 *    - `/site/:slug`     -> `<PublicSitePage />` (Step 5: Public unauthenticated live website renderer!)
 * 2. Conditionally hide builder `<Navbar />` on `/site/:slug` so the published client website renders cleanly standalone.
 */
