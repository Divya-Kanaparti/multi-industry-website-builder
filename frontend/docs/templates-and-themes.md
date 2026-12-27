# Templates and industry themes

The shared router and Vite config are placeholders on the branch reviewed. This module leaves them and the earlier placeholder tier files intact. Use these implemented exports when connecting the router. Avoid importing placeholder components with similar names.

From frontend run npm install and then:

```sh
npm run dev -- --config src/template-engine/demo.config.js --mode template-engine
```

Open /template-demo.html on the printed port. The separate demo uses fictional records and hash routing. Only this dev mode uses mocks. Checkout ends at a handoff screen.

Check both module entry points without writing build output:

```sh
npm run build -- --config src/template-engine/demo.config.js
```

## Team router

In src/App.jsx import the pages and add these routes inside the existing router. Only the first two belong in the authenticated layout.

```jsx
import { TemplateGallery, TemplatePreview, PublicSitePage } from './template-engine';

<Route path="/dashboard/templates/:websiteId" element={<TemplateGallery />} />
<Route path="/dashboard/preview/:websiteId/:templateId" element={<TemplatePreview />} />
<Route path="/site/:slug" element={<PublicSitePage />} />
```

- Member 2 should link the saved form to the gallery with a real website ID. For the proposed /templates route, redirect to the gallery with that ID. Supply the protected checkout route /dashboard/checkout/:websiteId/:templateId or adapt routes/templateRoutes.js to the checkout modal. Hide builder navigation on the public route.
- Members 1 and 2 should connect api/templateApi.js to the shared authenticated client for private requests. Keep public requests independent. VITE_API_BASE_URL may be the host or end in /api. Confirm GET /api/website/{id} and uploaded URLs against the data examples.
- Member 4 supplies GET /api/templates, /api/templates/{id} and /api/themes/{industry}. Confirm IDs, tier_name and INR prices.
- Member 5 supplies GET /api/public/site/{slug} with business, template and theme. The server must withhold unpaid data and restrict published fields to purchased features. Test a paid site after editing.
- Module CSS is precompiled and scoped. The team can retain plain CSS. To update utility classes, regenerate with node src/template-engine/compile.cjs in a development environment with Tailwind 3, PostCSS 8 and Autoprefixer 10. Copy the font stylesheet link from template-demo.html to the team HTML if those fonts are desired.
- The tests in src/template-engine/test require Vitest 2, jsdom 25, @testing-library/react 16 and @testing-library/jest-dom 6 with setup.js as a setup file. These are optional development dependencies. Use the standalone project for its configured test runner.
