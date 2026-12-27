// import {
//   Routes,
//   Route,
//   useLocation,
//   Navigate,
// } from 'react-router-dom';

// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import ProtectedRoute from './components/ProtectedRoute';

// import LandingPage from './pages/LandingPage';
// import LoginPage from './pages/LoginPage';
// import RegisterPage from './pages/RegisterPage';
// import ForgotPasswordPage from './pages/ForgotPasswordPage';

// import DashboardPage from './pages/DashboardPage';
// import WebsiteFormPage from './pages/WebsiteFormPage';
// import TemplatesPage from './pages/TemplatesPage';
// import CheckoutPage from './pages/CheckoutPage';
// import ConfirmationPage from './pages/ConfirmationPage';
// import PublicSitePage from './pages/PublicSitePage';
// import PaymentHistoryPage from './pages/PaymentHistoryPage';

// import { useTheme } from './context/ThemeContext';

// import './styles/dark-mode.css';

// export default function App() {
//   const location = useLocation();

//   const { theme } = useTheme();

//   // Identify published business websites
//   const isPublicSite =
//     location.pathname.startsWith('/site/');

//   // Identify authentication pages
//   const isAuthPage = [
//     '/login',
//     '/register',
//     '/forgot-password',
//   ].includes(location.pathname.replace(/\/+$/, ''));

//   return (
//     <div
//       className={isPublicSite ? undefined : 'sf-platform'}
//       data-theme={isPublicSite ? undefined : theme}
//     >
//       {/* Show navbar on platform pages */}
//       {!isPublicSite && <Navbar />}

//       <Routes>

//         {/* Public routes */}
//         <Route
//           path="/"
//           element={<LandingPage />}
//         />

//         <Route
//           path="/login"
//           element={<LoginPage />}
//         />

//         <Route
//           path="/register"
//           element={<RegisterPage />}
//         />

//         <Route
//           path="/forgot-password"
//           element={<ForgotPasswordPage />}
//         />

//         {/* Dashboard */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Payment history */}
//         <Route
//           path="/payment-history"
//           element={
//             <ProtectedRoute>
//               <PaymentHistoryPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Create website */}
//         <Route
//           path="/websites/new"
//           element={
//             <ProtectedRoute>
//               <WebsiteFormPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Edit website */}
//         <Route
//           path="/websites/:id/edit"
//           element={
//             <ProtectedRoute>
//               <WebsiteFormPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Template selection */}
//         <Route
//           path="/websites/:id/templates"
//           element={
//             <ProtectedRoute>
//               <TemplatesPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Checkout */}
//         <Route
//           path="/websites/:id/checkout"
//           element={
//             <ProtectedRoute>
//               <CheckoutPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Confirmation */}
//         <Route
//           path="/websites/:id/confirmation"
//           element={
//             <ProtectedRoute>
//               <ConfirmationPage />
//             </ProtectedRoute>
//           }
//         />

//         {/* Published website */}
//         <Route
//           path="/site/:slug"
//           element={<PublicSitePage />}
//         />

//         {/* Fallback */}
//         <Route
//           path="*"
//           element={<Navigate to="/" replace />}
//         />

//       </Routes>

//       {/* Hide footer on authentication and published website pages */}
//       {!isPublicSite && !isAuthPage && <Footer />}

//     </div>
//   );
// }



import { useEffect, useState } from 'react';

import {
  Routes,
  Route,
  useLocation,
  Navigate,
} from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

import DashboardPage from './pages/DashboardPage';
import WebsiteFormPage from './pages/WebsiteFormPage';
import TemplatesPage from './pages/TemplatesPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import PublicSitePage from './pages/PublicSitePage';
import PaymentHistoryPage from './pages/PaymentHistoryPage';

import { useTheme } from './context/ThemeContext';
import { ensureBackendReady } from './api/client';

import './styles/dark-mode.css';

export default function App() {
  const location = useLocation();

  const { theme } = useTheme();

  const [backendStatus, setBackendStatus] =
    useState('checking');

  const [retryCount, setRetryCount] =
    useState(0);

  // Identify published business websites
  const isPublicSite =
    location.pathname.startsWith('/site/');

  // Identify authentication pages
  const isAuthPage = [
    '/login',
    '/register',
    '/forgot-password',
  ].includes(location.pathname.replace(/\/+$/, ''));

  // Automatically connect to the backend
  useEffect(() => {
    let cancelled = false;

    async function connectBackend() {
      setBackendStatus('checking');

      try {
        await ensureBackendReady();

        if (!cancelled) {
          setBackendStatus('ready');
        }
      } catch {
        if (!cancelled) {
          setBackendStatus('unavailable');
        }
      }
    }

    connectBackend();

    return () => {
      cancelled = true;
    };
  }, [location.pathname, retryCount]);

  return (
    <div
      className={isPublicSite ? undefined : 'sf-platform'}
      data-theme={isPublicSite ? undefined : theme}
    >
      {/* Show navbar on platform pages */}
      {!isPublicSite && <Navbar />}

      {/* Backend startup message */}
      {!isPublicSite && backendStatus === 'checking' && (
        <div
          role="status"
          style={{
            backgroundColor: '#eff6ff',
            color: '#1d4ed8',
            padding: '12px 20px',
            textAlign: 'center',
            fontSize: '14px',
            borderBottom: '1px solid #bfdbfe',
          }}
        >
          Connecting to the server. If the server is
          starting, this may take a minute or longer.
        </div>
      )}

      {/* Backend unavailable message */}
      {!isPublicSite &&
        backendStatus === 'unavailable' && (
          <div
            role="alert"
            style={{
              backgroundColor: '#fef2f2',
              color: '#b91c1c',
              padding: '12px 20px',
              textAlign: 'center',
              fontSize: '14px',
              borderBottom: '1px solid #fecaca',
            }}
          >
            The server is temporarily unavailable.

            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginLeft: '12px' }}
              onClick={() =>
                setRetryCount((previous) => previous + 1)
              }
            >
              Retry
            </button>
          </div>
        )}

      <Routes>

        {/* Public routes */}
        <Route
          path="/"
          element={<LandingPage />}
        />

        <Route
          path="/login"
          element={<LoginPage />}
        />

        <Route
          path="/register"
          element={<RegisterPage />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />

        {/* Dashboard */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />

        {/* Payment history */}
        <Route
          path="/payment-history"
          element={
            <ProtectedRoute>
              <PaymentHistoryPage />
            </ProtectedRoute>
          }
        />

        {/* Create website */}
        <Route
          path="/websites/new"
          element={
            <ProtectedRoute>
              <WebsiteFormPage />
            </ProtectedRoute>
          }
        />

        {/* Edit website */}
        <Route
          path="/websites/:id/edit"
          element={
            <ProtectedRoute>
              <WebsiteFormPage />
            </ProtectedRoute>
          }
        />

        {/* Template selection */}
        <Route
          path="/websites/:id/templates"
          element={
            <ProtectedRoute>
              <TemplatesPage />
            </ProtectedRoute>
          }
        />

        {/* Checkout */}
        <Route
          path="/websites/:id/checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />

        {/* Confirmation */}
        <Route
          path="/websites/:id/confirmation"
          element={
            <ProtectedRoute>
              <ConfirmationPage />
            </ProtectedRoute>
          }
        />

        {/* Published website */}
        <Route
          path="/site/:slug"
          element={<PublicSitePage />}
        />

        {/* Fallback */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />

      </Routes>

      {/* Hide footer on authentication and published websites */}
      {!isPublicSite && !isAuthPage && <Footer />}

    </div>
  );
}