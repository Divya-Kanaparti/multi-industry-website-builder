// // import { useState } from 'react';
// // import { Link, useNavigate } from 'react-router-dom';
// // import { AlertCircle, UserPlus } from 'lucide-react';
// // import { useAuth } from '../context/AuthContext';
// // import { useToast } from '../components/Toast';

// // export default function RegisterPage() {
// //   const { register, authLoading } = useAuth();
// //   const { showToast } = useToast();
// //   const navigate = useNavigate();

// //   const [form, setForm] = useState({
// //     name: '',
// //     email: '',
// //     password: '',
// //     confirmPassword: '',
// //   });
// //   const [errors, setErrors] = useState({});
// //   const [apiError, setApiError] = useState('');

// //   const validate = () => {
// //     const next = {};
// //     if (!form.name.trim() || form.name.trim().length < 2) {
// //       next.name = 'Full name must be at least 2 characters.';
// //     }
// //     if (!form.email.trim()) {
// //       next.email = 'Email is required.';
// //     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
// //       next.email = 'Enter a valid email address.';
// //     }
// //     if (!form.password || form.password.length < 6) {
// //       next.password = 'Password must be at least 6 characters.';
// //     }
// //     if (form.confirmPassword !== form.password) {
// //       next.confirmPassword = 'Passwords do not match.';
// //     }
// //     setErrors(next);
// //     return Object.keys(next).length === 0;
// //   };

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();
// //     setApiError('');
// //     if (!validate()) return;
// //     try {
// //       await register({
// //         name: form.name.trim(),
// //         email: form.email.trim(),
// //         password: form.password,
// //       });
// //       showToast('Account created! Welcome to SiteForge.', 'success');
// //       navigate('/dashboard', { replace: true });
// //     } catch (err) {
// //       setApiError(err.message || 'Registration failed. Please try again.');
// //     }
// //   };

// //   return (
// //     <div className="auth-wrapper">
// //       <div className="card auth-card">
// //         <div className="auth-header">
// //           <h1>Create Your Account</h1>
// //           <p>Launch a customized industry website in minutes</p>
// //         </div>

// //         {apiError && (
// //           <div className="alert alert-danger" style={{ marginBottom: 16 }}>
// //             <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
// //             <span>{apiError}</span>
// //           </div>
// //         )}

// //         <form onSubmit={handleSubmit} noValidate style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
// //           <div className="form-group">
// //             <label className="form-label" htmlFor="reg-name">
// //               Full Name <span className="req">*</span>
// //             </label>
// //             <input
// //               id="reg-name"
// //               type="text"
// //               className={`form-input ${errors.name ? 'has-error' : ''}`}
// //               placeholder="Dr. Ananya Sharma"
// //               value={form.name}
// //               onChange={(e) => setForm({ ...form, name: e.target.value })}
// //             />
// //             {errors.name && <span className="form-error">{errors.name}</span>}
// //           </div>

// //           <div className="form-group">
// //             <label className="form-label" htmlFor="reg-email">
// //               Email Address <span className="req">*</span>
// //             </label>
// //             <input
// //               id="reg-email"
// //               type="email"
// //               className={`form-input ${errors.email ? 'has-error' : ''}`}
// //               placeholder="ananya@apexhospital.in"
// //               value={form.email}
// //               onChange={(e) => setForm({ ...form, email: e.target.value })}
// //             />
// //             {errors.email && <span className="form-error">{errors.email}</span>}
// //           </div>

// //           <div className="form-group">
// //             <label className="form-label" htmlFor="reg-password">
// //               Password <span className="req">*</span>
// //             </label>
// //             <input
// //               id="reg-password"
// //               type="password"
// //               className={`form-input ${errors.password ? 'has-error' : ''}`}
// //               placeholder="Minimum 6 characters"
// //               value={form.password}
// //               onChange={(e) => setForm({ ...form, password: e.target.value })}
// //             />
// //             {errors.password && <span className="form-error">{errors.password}</span>}
// //           </div>

// //           <div className="form-group">
// //             <label className="form-label" htmlFor="reg-confirm">
// //               Confirm Password <span className="req">*</span>
// //             </label>
// //             <input
// //               id="reg-confirm"
// //               type="password"
// //               className={`form-input ${errors.confirmPassword ? 'has-error' : ''}`}
// //               placeholder="Re-enter password"
// //               value={form.confirmPassword}
// //               onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
// //             />
// //             {errors.confirmPassword && <span className="form-error">{errors.confirmPassword}</span>}
// //           </div>

// //           <button type="submit" className="btn btn-primary btn-lg" disabled={authLoading}>
// //             {authLoading ? <span className="spinner" /> : <UserPlus size={18} />}
// //             {authLoading ? 'Creating Account...' : 'Create Account'}
// //           </button>
// //         </form>

// //         <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
// //           Already have an account?{' '}
// //           <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 600 }}>
// //             Log in
// //           </Link>
// //         </p>
// //       </div>
// //     </div>
// //   );
// // }

// import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';
// import { AlertCircle, UserPlus, Eye, EyeOff } from 'lucide-react';

// import { useAuth } from '../context/AuthContext';
// import { useToast } from '../components/Toast';

// export default function RegisterPage() {
//   const { register, authLoading } = useAuth();
//   const { showToast } = useToast();
//   const navigate = useNavigate();

//   const [form, setForm] = useState({
//     name: '',
//     email: '',
//     password: '',
//     confirmPassword: '',
//   });

//   const [errors, setErrors] = useState({});
//   const [apiError, setApiError] = useState('');

//   // Password visibility
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   // Eye icon styling
//   const toggleButtonStyle = {
//     position: 'absolute',
//     right: 4,
//     top: '50%',
//     transform: 'translateY(-50%)',
//     background: 'transparent',
//     border: 'none',
//     color: 'var(--text-muted, #64748b)',
//     cursor: authLoading ? 'not-allowed' : 'pointer',
//     width: 40,
//     height: 40,
//     display: 'flex',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 6,
//     padding: 0,
//     zIndex: 1,
//   };

//   const validate = () => {
//     const next = {};

//     if (!form.name.trim() || form.name.trim().length < 2) {
//       next.name = 'Full name must be at least 2 characters.';
//     }

//     if (!form.email.trim()) {
//       next.email = 'Email is required.';
//     } else if (
//       !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
//     ) {
//       next.email = 'Enter a valid email address.';
//     }

//     if (!form.password || form.password.length < 6) {
//       next.password = 'Password must be at least 6 characters.';
//     }

//     if (form.confirmPassword !== form.password) {
//       next.confirmPassword = 'Passwords do not match.';
//     }

//     setErrors(next);

//     return Object.keys(next).length === 0;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setApiError('');

//     if (authLoading || !validate()) return;

//     try {
//       await register({
//         name: form.name.trim(),
//         email: form.email.trim(),
//         password: form.password,
//       });

//       showToast(
//         'Account created! Welcome to SiteForge.',
//         'success'
//       );

//       navigate('/dashboard', { replace: true });
//     } catch (err) {
//       setApiError(
//         err.message ||
//           'Registration failed. Please try again.'
//       );
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="card auth-card">

//         {/* Heading */}
//         <div className="auth-header">
//           <h1>Create Your Account</h1>

//           <p>
//             Launch a customized industry website in minutes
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

//         {/* Registration form */}
//         <form
//           onSubmit={handleSubmit}
//           noValidate
//           style={{
//             display: 'flex',
//             flexDirection: 'column',
//             gap: 15,
//           }}
//         >

//           {/* Full name */}
//           <div className="form-group">
//             <label
//               className="form-label"
//               htmlFor="reg-name"
//             >
//               Full Name <span className="req">*</span>
//             </label>

//             <input
//               id="reg-name"
//               type="text"
//               autoComplete="name"
//               className={`form-input ${
//                 errors.name ? 'has-error' : ''
//               }`}
//               placeholder="Dr. Ananya Sharma"
//               value={form.name}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   name: e.target.value,
//                 })
//               }
//               disabled={authLoading}
//             />

//             {errors.name && (
//               <span className="form-error">
//                 {errors.name}
//               </span>
//             )}
//           </div>

//           {/* Email address */}
//           <div className="form-group">
//             <label
//               className="form-label"
//               htmlFor="reg-email"
//             >
//               Email Address <span className="req">*</span>
//             </label>

//             <input
//               id="reg-email"
//               type="email"
//               autoComplete="email"
//               className={`form-input ${
//                 errors.email ? 'has-error' : ''
//               }`}
//               placeholder="ananya@apexhospital.in"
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

//           {/* Password */}
//           <div className="form-group">
//             <label
//               className="form-label"
//               htmlFor="reg-password"
//             >
//               Password <span className="req">*</span>
//             </label>

//             <div
//               style={{
//                 position: 'relative',
//                 width: '100%',
//                 minWidth: 0,
//               }}
//             >
//               <input
//                 id="reg-password"
//                 type={showPassword ? 'text' : 'password'}
//                 autoComplete="new-password"
//                 className={`form-input ${
//                   errors.password ? 'has-error' : ''
//                 }`}
//                 placeholder="Minimum 6 characters"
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
//                   boxSizing: 'border-box',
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
//                 aria-controls="reg-password"
//                 style={toggleButtonStyle}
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
//           </div>

//           {/* Confirm password */}
//           <div className="form-group">
//             <label
//               className="form-label"
//               htmlFor="reg-confirm"
//             >
//               Confirm Password <span className="req">*</span>
//             </label>

//             <div
//               style={{
//                 position: 'relative',
//                 width: '100%',
//                 minWidth: 0,
//               }}
//             >
//               <input
//                 id="reg-confirm"
//                 type={
//                   showConfirmPassword
//                     ? 'text'
//                     : 'password'
//                 }
//                 autoComplete="new-password"
//                 className={`form-input ${
//                   errors.confirmPassword
//                     ? 'has-error'
//                     : ''
//                 }`}
//                 placeholder="Re-enter password"
//                 value={form.confirmPassword}
//                 onChange={(e) =>
//                   setForm({
//                     ...form,
//                     confirmPassword: e.target.value,
//                   })
//                 }
//                 disabled={authLoading}
//                 style={{
//                   width: '100%',
//                   boxSizing: 'border-box',
//                   paddingRight: 48,
//                 }}
//               />

//               <button
//                 type="button"
//                 onClick={() =>
//                   setShowConfirmPassword((prev) => !prev)
//                 }
//                 disabled={authLoading}
//                 aria-label={
//                   showConfirmPassword
//                     ? 'Hide confirm password'
//                     : 'Show confirm password'
//                 }
//                 title={
//                   showConfirmPassword
//                     ? 'Hide confirm password'
//                     : 'Show confirm password'
//                 }
//                 aria-controls="reg-confirm"
//                 style={toggleButtonStyle}
//               >
//                 {showConfirmPassword ? (
//                   <EyeOff size={20} />
//                 ) : (
//                   <Eye size={20} />
//                 )}
//               </button>
//             </div>

//             {errors.confirmPassword && (
//               <span className="form-error">
//                 {errors.confirmPassword}
//               </span>
//             )}
//           </div>

//           {/* Create account button */}
//           <button
//             type="submit"
//             className="btn btn-primary btn-lg"
//             disabled={authLoading}
//           >
//             {authLoading ? (
//               <span className="spinner" />
//             ) : (
//               <UserPlus size={18} />
//             )}

//             {authLoading
//               ? 'Creating Account...'
//               : 'Create Account'}
//           </button>
//         </form>

//         {/* Login link */}
//         <p
//           style={{
//             textAlign: 'center',
//             marginTop: 20,
//             fontSize: '0.9rem',
//             color: 'var(--text-muted)',
//           }}
//         >
//           Already have an account?{' '}

//           <Link
//             to="/login"
//             style={{
//               color: 'var(--primary)',
//               fontWeight: 600,
//             }}
//           >
//             Log in
//           </Link>
//         </p>

//       </div>
//     </div>
//   );
// }

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, UserPlus, Eye, EyeOff } from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import GoogleSignIn from '../components/GoogleSignIn';

export default function RegisterPage() {
  const { register, authLoading } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const toggleButtonStyle = {
    position: 'absolute',
    right: 4,
    top: '50%',
    transform: 'translateY(-50%)',
    background: 'transparent',
    border: 'none',
    color: 'var(--text-muted, #64748b)',
    cursor: authLoading ? 'not-allowed' : 'pointer',
    width: 40,
    height: 40,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 6,
    padding: 0,
    zIndex: 1,
  };

  const validate = () => {
    const next = {};

    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Full name must be at least 2 characters.';
    }

    if (!form.email.trim()) {
      next.email = 'Email is required.';
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      next.email = 'Enter a valid email address.';
    }

    if (!form.password || form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }

    if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords do not match.';
    }

    setErrors(next);

    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setApiError('');

    if (authLoading || !validate()) return;

    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
      });

      showToast(
        'Account created! Welcome to SiteForge.',
        'success'
      );

      navigate('/dashboard', {
        replace: true,
      });
    } catch (err) {
      setApiError(
        err.message ||
          'Registration failed. Please try again.'
      );
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card auth-card">

        {/* Heading */}
        <div className="auth-header">
          <h1>Create Your Account</h1>

          <p>
            Launch a customized industry website in minutes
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

        {/* Registration form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 15,
          }}
        >

          {/* Full name */}
          <div className="form-group">
            <label
              className="form-label"
              htmlFor="reg-name"
            >
              Full Name <span className="req">*</span>
            </label>

            <input
              id="reg-name"
              type="text"
              autoComplete="name"
              className={`form-input ${
                errors.name ? 'has-error' : ''
              }`}
              placeholder="Dr. Ananya Sharma"
              value={form.name}
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              disabled={authLoading}
            />

            {errors.name && (
              <span className="form-error">
                {errors.name}
              </span>
            )}
          </div>

          {/* Email address */}
          <div className="form-group">
            <label
              className="form-label"
              htmlFor="reg-email"
            >
              Email Address <span className="req">*</span>
            </label>

            <input
              id="reg-email"
              type="email"
              autoComplete="email"
              className={`form-input ${
                errors.email ? 'has-error' : ''
              }`}
              placeholder="ananya@apexhospital.in"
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

          {/* Password */}
          <div className="form-group">
            <label
              className="form-label"
              htmlFor="reg-password"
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
                id="reg-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="new-password"
                className={`form-input ${
                  errors.password ? 'has-error' : ''
                }`}
                placeholder="Minimum 6 characters"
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
                aria-controls="reg-password"
                style={toggleButtonStyle}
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
          </div>

          {/* Confirm password */}
          <div className="form-group">
            <label
              className="form-label"
              htmlFor="reg-confirm"
            >
              Confirm Password <span className="req">*</span>
            </label>

            <div
              style={{
                position: 'relative',
                width: '100%',
                minWidth: 0,
              }}
            >
              <input
                id="reg-confirm"
                type={
                  showConfirmPassword
                    ? 'text'
                    : 'password'
                }
                autoComplete="new-password"
                className={`form-input ${
                  errors.confirmPassword
                    ? 'has-error'
                    : ''
                }`}
                placeholder="Re-enter password"
                value={form.confirmPassword}
                onChange={(e) =>
                  setForm({
                    ...form,
                    confirmPassword: e.target.value,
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
                  setShowConfirmPassword((prev) => !prev)
                }
                disabled={authLoading}
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                title={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                aria-controls="reg-confirm"
                style={toggleButtonStyle}
              >
                {showConfirmPassword ? (
                  <EyeOff size={20} />
                ) : (
                  <Eye size={20} />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <span className="form-error">
                {errors.confirmPassword}
              </span>
            )}
          </div>

          {/* Create account */}
          <button
            type="submit"
            className="btn btn-primary btn-lg"
            disabled={authLoading}
          >
            {authLoading ? (
              <span className="spinner" />
            ) : (
              <UserPlus size={18} />
            )}

            {authLoading
              ? 'Creating Account...'
              : 'Create Account'}
          </button>
        </form>

        {/* Google Authentication */}
        <GoogleSignIn redirectTo="/dashboard" />

        {/* Login link */}
        <p
          style={{
            textAlign: 'center',
            marginTop: 20,
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
          }}
        >
          Already have an account?{' '}

          <Link
            to="/login"
            style={{
              color: 'var(--primary)',
              fontWeight: 600,
            }}
          >
            Log in
          </Link>
        </p>

      </div>
    </div>
  );
}