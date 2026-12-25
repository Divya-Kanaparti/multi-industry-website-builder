import { IS_MOCK_MODE } from './api/templateApi';
import React, { Suspense, lazy } from 'react';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import WebsiteSkeleton from './components/templates/WebsiteSkeleton';

const Member3Playground = lazy(() => import('./pages/Member3Playground'));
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
          <Route path="/" element={<Navigate to="/member3-demo" replace />} />
          <Route path="/member3-demo" element={<Member3Playground />} />
          <Route
            path="/member3-demo/gallery/:websiteId"
            element={<TemplateGallery demoMode />}
          />
          <Route
            path="/member3-demo/preview/:websiteId/:templateId"
            element={<TemplatePreview demoMode />}
          />
          <Route
            path="/member3-demo/public/:slug"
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
          <Route path="*" element={IS_MOCK_MODE ? <Navigate to="/member3-demo" replace /> : <main className="p-8">Open a website link or sign in through the team dashboard.</main>} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
