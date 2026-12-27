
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

// import { useTheme } from './context/ThemeContext';

// import './styles/dark-mode.css';


// export default function App() {
//   const location = useLocation();

//   const { theme } = useTheme();

//   const isPublicSite = location.pathname.startsWith('/site/');


//   return (
//     <div
//       className={isPublicSite ? undefined : 'sf-platform'}
//       data-theme={isPublicSite ? undefined : theme}
//     >

//       {!isPublicSite && <Navbar />}

//       <Routes>

//         {/* Public authentication routes */}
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


//         {/* Protected dashboard */}
//         <Route
//           path="/dashboard"
//           element={
//             <ProtectedRoute>
//               <DashboardPage />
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


//         {/* Payment checkout */}
//         <Route
//           path="/websites/:id/checkout"
//           element={
//             <ProtectedRoute>
//               <CheckoutPage />
//             </ProtectedRoute>
//           }
//         />


//         {/* Payment confirmation */}
//         <Route
//           path="/websites/:id/confirmation"
//           element={
//             <ProtectedRoute>
//               <ConfirmationPage />
//             </ProtectedRoute>
//           }
//         />


//         {/* Published public website */}
//         <Route
//           path="/site/:slug"
//           element={<PublicSitePage />}
//         />


//         {/* Fallback route */}
//         <Route
//           path="*"
//           element={<Navigate to="/" replace />}
//         />

//       </Routes>

//       {!isPublicSite && <Footer />}

//     </div>
//   );
// }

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

import './styles/dark-mode.css';


export default function App() {
  const location = useLocation();

  const { theme } = useTheme();

  const isPublicSite =
    location.pathname.startsWith('/site/');

  return (
    <div
      className={isPublicSite ? undefined : 'sf-platform'}
      data-theme={isPublicSite ? undefined : theme}
    >
      {!isPublicSite && <Navbar />}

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

      {!isPublicSite && <Footer />}

    </div>
  );
}