import { IS_MOCK_MODE } from './api/templateApi';
import React, { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import WebsiteSkeleton from './components/templates/WebsiteSkeleton';

const TemplatePlayground = lazy(() => import('./pages/TemplatePlayground'));
const TemplateGallery = lazy(() => import('./pages/TemplateGallery'));
const TemplatePreview = lazy(() => import('./pages/TemplatePreview'));
const PublicWebsite = lazy(() => import('./pages/PublicWebsite'));
const CheckoutHandoffDemo = lazy(() => import('./pages/CheckoutHandoffDemo'));

export default function App() {
  return (
    <HashRouter>
      <Suspense fallback={<WebsiteSkeleton label="Loading page..." />}>
        <Routes>
          {IS_MOCK_MODE && <>
          <Route path="/" element={<Navigate to="/template-demo" replace />} />
          <Route path="/template-demo" element={<TemplatePlayground />} />
          <Route
            path="/template-demo/gallery/:websiteId"
            element={<TemplateGallery demoMode />}
          />
          <Route
            path="/template-demo/preview/:websiteId/:templateId"
            element={<TemplatePreview demoMode />}
          />
          <Route
            path="/template-demo/public/:slug"
            element={<PublicWebsite demoMode />}
          />

          </>}
          {/* Production-Aligned Team Integration Routes */}
          <Route path="/dashboard/templates/:websiteId" element={<TemplateGallery />} />
          <Route
            path="/dashboard/preview/:websiteId/:templateId"
            element={<TemplatePreview />}
          />
          {IS_MOCK_MODE && <Route
            path="/dashboard/checkout/:websiteId/:templateId"
            element={<CheckoutHandoffDemo />}
          />}
          <Route path="/site/:slug" element={<PublicWebsite />} />

          {/* Fallback */}
          <Route path="*" element={IS_MOCK_MODE ? <Navigate to="/template-demo" replace /> : <main className="p-8">Open a website link or sign in through the team dashboard.</main>} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
