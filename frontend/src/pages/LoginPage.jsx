
// // import { useState } from 'react';
// // import { Link, useNavigate, useLocation } from 'react-router-dom';
// // import { AlertCircle, LogIn } from 'lucide-react';

// // import { useAuth } from '../context/AuthContext';
// // import { useToast } from '../components/Toast';

// // export default function LoginPage() {
// //   const { login, authLoading } = useAuth();
// //   const { showToast } = useToast();

// //   const navigate = useNavigate();
// //   const location = useLocation();

// //   const redirectTo = location.state?.from || '/dashboard';

// //   const [form, setForm] = useState({
// //     email: '',
// //     password: '',
// //   });

// //   const [errors, setErrors] = useState({});
// //   const [apiError, setApiError] = useState('');


// //   // Validate login form
// //   const validate = () => {
// //     const next = {};

// //     if (!form.email.trim()) {
// //       next.email = 'Email is required.';
// //     } else if (
// //       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
// //     ) {
// //       next.email = 'Enter a valid email address.';
// //     }

// //     if (!form.password) {
// //       next.password = 'Password is required.';
// //     }

// //     setErrors(next);

// //     return Object.keys(next).length === 0;
// //   };


// //   // Handle login
// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     setApiError('');

// //     if (authLoading || !validate()) return;

// //     try {
// //       await login({
// //         email: form.email.trim(),
// //         password: form.password,
// //       });

// //       showToast('Welcome back!', 'success');

// //       navigate(redirectTo, {
// //         replace: true,
// //       });

// //     } catch (err) {
// //       setApiError(
// //         err.message ||
// //           'Login failed. Please check your credentials.'
// //       );
// //     }
// //   };


// //   return (
// //     <div className="auth-wrapper">
// //       <div className="card auth-card">

// //         {/* Heading */}
// //         <div className="auth-header">
// //           <h1>Welcome Back</h1>

// //           <p>
// //             Log in to manage and publish your business website
// //           </p>
// //         </div>


// //         {/* Backend error message */}
// //         {apiError && (
// //           <div
// //             className="alert alert-danger"
// //             role="alert"
// //             style={{ marginBottom: 16 }}
// //           >
// //             <AlertCircle
// //               size={18}
// //               style={{
// //                 flexShrink: 0,
// //                 marginTop: 2,
// //               }}
// //             />

// //             <span>{apiError}</span>
// //           </div>
// //         )}


// //         {/* Login form */}
// //         <form
// //           onSubmit={handleSubmit}
// //           noValidate
// //           style={{
// //             display: 'flex',
// //             flexDirection: 'column',
// //             gap: 16,
// //           }}
// //         >

// //           {/* Email field */}
// //           <div className="form-group">

// //             <label
// //               className="form-label"
// //               htmlFor="login-email"
// //             >
// //               Email Address <span className="req">*</span>
// //             </label>

// //             <input
// //               id="login-email"
// //               type="email"
// //               autoComplete="email"
// //               className={`form-input ${
// //                 errors.email ? 'has-error' : ''
// //               }`}
// //               placeholder="you@company.com"
// //               value={form.email}
// //               onChange={(e) =>
// //                 setForm({
// //                   ...form,
// //                   email: e.target.value,
// //                 })
// //               }
// //               disabled={authLoading}
// //             />

// //             {errors.email && (
// //               <span className="form-error">
// //                 {errors.email}
// //               </span>
// //             )}
// //           </div>


// //           {/* Password field */}
// //           <div className="form-group">

// //             <label
// //               className="form-label"
// //               htmlFor="login-password"
// //             >
// //               Password <span className="req">*</span>
// //             </label>

// //             <input
// //               id="login-password"
// //               type="password"
// //               autoComplete="current-password"
// //               className={`form-input ${
// //                 errors.password ? 'has-error' : ''
// //               }`}
// //               placeholder="Enter your password"
// //               value={form.password}
// //               onChange={(e) =>
// //                 setForm({
// //                   ...form,
// //                   password: e.target.value,
// //                 })
// //               }
// //               disabled={authLoading}
// //             />

// //             {errors.password && (
// //               <span className="form-error">
// //                 {errors.password}
// //               </span>
// //             )}


// //             {/* Forgot Password Link */}
// //             <div
// //               style={{
// //                 display: 'flex',
// //                 justifyContent: 'flex-end',
// //                 marginTop: 8,
// //               }}
// //             >
// //               <Link
// //                 to="/forgot-password"
// //                 style={{
// //                   color: 'var(--primary)',
// //                   fontWeight: 600,
// //                   fontSize: '0.85rem',
// //                   textDecoration: 'none',
// //                 }}
// //               >
// //                 Forgot Password?
// //               </Link>
// //             </div>

// //           </div>


// //           {/* Login button */}
// //           <button
// //             type="submit"
// //             className="btn btn-primary btn-lg"
// //             disabled={authLoading}
// //           >
// //             {authLoading ? (
// //               <span className="spinner" />
// //             ) : (
// //               <LogIn size={18} />
// //             )}

// //             {authLoading ? 'Signing in...' : 'Log In'}
// //           </button>

// //         </form>


// //         {/* Registration link */}
// //         <p
// //           style={{
// //             textAlign: 'center',
// //             marginTop: 20,
// //             fontSize: '0.9rem',
// //             color: 'var(--text-muted)',
// //           }}
// //         >
// //           Don&apos;t have an account?{' '}

// //           <Link
// //             to="/register"
// //             style={{
// //               color: 'var(--primary)',
// //               fontWeight: 600,
// //             }}
// //           >
// //             Create one
// //           </Link>
// //         </p>

// //       </div>
// //     </div>
// //   );
// // }


// import { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import { AlertCircle, LogIn, Eye, EyeOff } from 'lucide-react';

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
//   const [showPassword, setShowPassword] = useState(false);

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
//               style={{
//                 flexShrink: 0,
//                 marginTop: 2,
//               }}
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

//             {/* Password input with visibility toggle */}
//             <div
//               style={{
//                 position: 'relative',
//                 width: '100%',
//               }}
//             >
//               <input
//                 id="login-password"
//                 type={showPassword ? 'text' : 'password'}
//                 autoComplete="current-password"
//                 className={`form-input ${
//                   errors.password ? 'has-error' : ''
//                 }`}
//                 placeholder="Enter your password"
//                 value={form.password}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     password: e.target.value,
//                   })
//                 }
//                 disabled={authLoading}
//                 style={{
//                   width: '100%',
//                   paddingRight: 48,
//                 }}
//               />

//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowPassword((prev) => !prev)
//                 }
//                 disabled={authLoading}
//                 aria-label={
//                   showPassword
//                     ? 'Hide password'
//                     : 'Show password'
//                 }
//                 title={
//                   showPassword
//                     ? 'Hide password'
//                     : 'Show password'
//                 }
//                 aria-controls="login-password"
//                 style={{
//                   position: 'absolute',
//                   right: 4,
//                   top: '50%',
//                   transform: 'translateY(-50%)',
//                   background: 'transparent',
//                   border: 'none',
//                   color: 'var(--text-muted)',
//                   cursor: authLoading
//                     ? 'not-allowed'
//                     : 'pointer',
//                   width: 40,
//                   height: 40,
//                   display: 'flex',
//                   alignItems: 'center',
//                   justifyContent: 'center',
//                   borderRadius: 6,
//                 }}
//               >
//                 {showPassword ? (
//                   <EyeOff size={20} />
//                 ) : (
//                   <Eye size={20} />
//                 )}
//               </button>
//             </div>

//             {errors.password && (
//               <span className="form-error">
//                 {errors.password}
//               </span>
//             )}

//             {/* Forgot Password Link */}
//             <div
//               style={{
//                 display: 'flex',
//                 justifyContent: 'flex-end',
//                 marginTop: 8,
//               }}
//             >
//               <Link
//                 to="/forgot-password"
//                 style={{
//                   color: 'var(--primary)',
//                   fontWeight: 600,
//                   fontSize: '0.85rem',
//                   textDecoration: 'none',
//                 }}
//               >
//                 Forgot Password?
//               </Link>
//             </div>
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
import { AlertCircle, LogIn, Eye, EyeOff } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import GoogleSignIn from '../components/GoogleSignIn';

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
  const [showPassword, setShowPassword] = useState(false);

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

        {/* Backend error */}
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

        {/* Regular login form */}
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

            <div
              style={{
                position: 'relative',
                width: '100%',
                minWidth: 0,
              }}
            >
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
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
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  paddingRight: 48,
                }}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((prev) => !prev)
                }
                disabled={authLoading}
                aria-label={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
                title={
                  showPassword
                    ? 'Hide password'
                    : 'Show password'
                }
                aria-controls="login-password"
                style={{
                  position: 'absolute',
                  right: 4,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted, #64748b)',
                  cursor: authLoading
                    ? 'not-allowed'
                    : 'pointer',
                  width: 40,
                  height: 40,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 6,
                  padding: 0,
                  zIndex: 1,
                }}
              >
                {showPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>

            {errors.password && (
              <span className="form-error">
                {errors.password}
              </span>
            )}

            {/* Forgot Password */}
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

        {/* Google Authentication */}
        <GoogleSignIn redirectTo={redirectTo} />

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