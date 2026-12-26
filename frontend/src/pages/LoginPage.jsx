// import { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { AlertCircle, LogIn } from 'lucide-react';

// import { useAuth } from '../context/AuthContext';
// import { useToast } from '../components/Toast';

// export default function LoginPage() {
//   const { login, authLoading } = useAuth();
//   const { showToast } = useToast();

//   const navigate = useNavigate();
//   const location = useLocation();

//   const redirectTo = location.state?.from || '/dashboard';

//   const [form, setForm] = useState({
//     email: '',
//     password: '',
//   });

//   const [errors, setErrors] = useState({});
//   const [apiError, setApiError] = useState('');

//   // Validate login fields
//   const validate = () => {
//     const next = {};

//     if (!form.email.trim()) {
//       next.email = 'Email is required.';
//     } else if (
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
//     ) {
//       next.email = 'Enter a valid email address.';
//     }

//     if (!form.password) {
//       next.password = 'Password is required.';
//     }

//     setErrors(next);

//     return Object.keys(next).length === 0;
//   };

//   // Submit login request
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     setApiError('');

//     if (authLoading || !validate()) return;

//     try {
//       await login({
//         email: form.email.trim(),
//         password: form.password,
//       });

//       showToast('Welcome back!', 'success');

//       navigate(redirectTo, {
//         replace: true,
//       });
//     } catch (err) {
//       setApiError(
//         err.message ||
//           'Login failed. Please check your credentials.'
//       );
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="card auth-card">

//         {/* Heading */}
//         <div className="auth-header">
//           <h1>Welcome Back</h1>

//           <p>
//             Log in to manage and publish your business website
//           </p>
//         </div>

//         {/* Backend error message */}
//         {apiError && (
//           <div
//             className="alert alert-danger"
//             role="alert"
//             style={{ marginBottom: 16 }}
//           >
//             <AlertCircle
//               size={18}
//               style={{ flexShrink: 0, marginTop: 2 }}
//             />

//             <span>{apiError}</span>
//           </div>
//         )}

//         {/* Login form */}
//         <form
//           onSubmit={handleSubmit}
//           noValidate
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: 16,
//           }}
//         >

//           {/* Email field */}
//           <div className="form-group">
//             <label
//               className="form-label"
//               htmlFor="login-email"
//             >
//               Email Address <span className="req">*</span>
//             </label>

//             <input
//               id="login-email"
//               type="email"
//               autoComplete="email"
//               className={`form-input ${
//                 errors.email ? 'has-error' : ''
//               }`}
//               placeholder="you@company.com"
//               value={form.email}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   email: e.target.value,
//                 })
//               }
//               disabled={authLoading}
//             />

//             {errors.email && (
//               <span className="form-error">
//                 {errors.email}
//               </span>
//             )}
//           </div>

//           {/* Password field */}
//           <div className="form-group">
//             <label
//               className="form-label"
//               htmlFor="login-password"
//             >
//               Password <span className="req">*</span>
//             </label>

//             <input
//               id="login-password"
//               type="password"
//               autoComplete="current-password"
//               className={`form-input ${
//                 errors.password ? 'has-error' : ''
//               }`}
//               placeholder="Enter your password"
//               value={form.password}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   password: e.target.value,
//                 })
//               }
//               disabled={authLoading}
//             />

//             {errors.password && (
//               <span className="form-error">
//                 {errors.password}
//               </span>
//             )}
//           </div>

//           {/* Login button */}
//           <button
//             type="submit"
//             className="btn btn-primary btn-lg"
//             disabled={authLoading}
//           >
//             {authLoading ? (
//               <span className="spinner" />
//             ) : (
//               <LogIn size={18} />
//             )}

//             {authLoading ? 'Signing in...' : 'Log In'}
//           </button>
//         </form>

//         {/* Registration link */}
//         <p
//           style={{
//             textAlign: 'center',
//             marginTop: 20,
//             fontSize: '0.9rem',
//             color: 'var(--text-muted)',
//           }}
//         >
//           Don&apos;t have an account?{' '}

//           <Link
//             to="/register"
//             style={{
//               color: 'var(--primary)',
//               fontWeight: 600,
//             }}
//           >
//             Create one
//           </Link>
//         </p>

//       </div>
//     </div>
//   );
// }


import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AlertCircle, LogIn } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export default function LoginPage() {
  const { login, authLoading } = useAuth();
  const { showToast } = useToast();

  const navigate = useNavigate();
  const location = useLocation();

  const redirectTo = location.state?.from || '/dashboard';

  const [form, setForm] = useState({
    email: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');


  // Validate login form
  const validate = () => {
    const next = {};

    if (!form.email.trim()) {
      next.email = 'Email is required.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Enter a valid email address.';
    }

    if (!form.password) {
      next.password = 'Password is required.';
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };


  // Handle login
  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiError('');

    if (authLoading || !validate()) return;

    try {
      await login({
        email: form.email.trim(),
        password: form.password,
      });

      showToast('Welcome back!', 'success');

      navigate(redirectTo, {
        replace: true,
      });

    } catch (err) {
      setApiError(
        err.message ||
          'Login failed. Please check your credentials.'
      );
    }
  };


  return (
    <div className="auth-wrapper">
      <div className="card auth-card">

        {/* Heading */}
        <div className="auth-header">
          <h1>Welcome Back</h1>

          <p>
            Log in to manage and publish your business website
          </p>
        </div>


        {/* Backend error message */}
        {apiError && (
          <div
            className="alert alert-danger"
            role="alert"
            style={{ marginBottom: 16 }}
          >
            <AlertCircle
              size={18}
              style={{
                flexShrink: 0,
                marginTop: 2,
              }}
            />

            <span>{apiError}</span>
          </div>
        )}


        {/* Login form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >

          {/* Email field */}
          <div className="form-group">

            <label
              className="form-label"
              htmlFor="login-email"
            >
              Email Address <span className="req">*</span>
            </label>

            <input
              id="login-email"
              type="email"
              autoComplete="email"
              className={`form-input ${
                errors.email ? 'has-error' : ''
              }`}
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              disabled={authLoading}
            />

            {errors.email && (
              <span className="form-error">
                {errors.email}
              </span>
            )}
          </div>


          {/* Password field */}
          <div className="form-group">

            <label
              className="form-label"
              htmlFor="login-password"
            >
              Password <span className="req">*</span>
            </label>

            <input
              id="login-password"
              type="password"
              autoComplete="current-password"
              className={`form-input ${
                errors.password ? 'has-error' : ''
              }`}
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value,
                })
              }
              disabled={authLoading}
            />

            {errors.password && (
              <span className="form-error">
                {errors.password}
              </span>
            )}


            {/* Forgot Password Link */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'flex-end',
                marginTop: 8,
              }}
            >
              <Link
                to="/forgot-password"
                style={{
                  color: 'var(--primary)',
                  fontWeight: 600,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                }}
              >
                Forgot Password?
              </Link>
            </div>

          </div>


          {/* Login button */}
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={authLoading}
          >
            {authLoading ? (
              <span className="spinner" />
            ) : (
              <LogIn size={18} />
            )}

            {authLoading ? 'Signing in...' : 'Log In'}
          </button>

        </form>


        {/* Registration link */}
        <p
          style={{
            textAlign: 'center',
            marginTop: 20,
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
          }}
        >
          Don&apos;t have an account?{' '}

          <Link
            to="/register"
            style={{
              color: 'var(--primary)',
              fontWeight: 600,
            }}
          >
            Create one
          </Link>
        </p>

      </div>
    </div>
  );
}