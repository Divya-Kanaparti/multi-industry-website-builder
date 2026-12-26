// import { useState } from 'react';
// import { Link, useNavigate, useLocation } from 'react-router-dom';
// import {
//   AlertCircle,
//   CheckCircle2,
//   LogIn,
//   Mail,
//   ArrowLeft,
//   KeyRound,
//   ShieldCheck,
// } from 'lucide-react';
// import { useAuth } from '../context/AuthContext';
// import { authApi } from '../api/endpoints';
// import { useToast } from '../components/Toast';

// export default function LoginPage() {
//   const { login, authLoading } = useAuth();
//   const { showToast } = useToast();
//   const navigate = useNavigate();
//   const location = useLocation();
//   const redirectTo = location.state?.from || '/dashboard';

//   const [form, setForm] = useState({ email: '', password: '' });
//   const [errors, setErrors] = useState({});
//   const [apiError, setApiError] = useState('');

//   // OTP-based Forgot Password state ('email' -> 'otp' -> 'newPassword')
//   const [showForgot, setShowForgot] = useState(false);
//   const [resetStep, setResetStep] = useState('email');
//   const [resetEmail, setResetEmail] = useState('');
//   const [otpInput, setOtpInput] = useState('');
//   const [newPassword, setNewPassword] = useState('');
//   const [confirmNewPassword, setConfirmNewPassword] = useState('');
//   const [resetError, setResetError] = useState('');
//   const [resetInfo, setResetInfo] = useState('');
//   const [resetLoading, setResetLoading] = useState(false);

//   const validate = () => {
//     const next = {};
//     if (!form.email.trim()) {
//       next.email = 'Email is required.';
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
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
//     if (!validate()) return;
//     try {
//       await login(form);
//       showToast('Welcome back!', 'success');
//       navigate(redirectTo, { replace: true });
//     } catch (err) {
//       setApiError(err.message || 'Login failed. Please check your credentials.');
//     }
//   };

//   const openForgotSection = () => {
//     setShowForgot(true);
//     setResetStep('email');
//     setResetEmail(form.email || '');
//     setOtpInput('');
//     setNewPassword('');
//     setConfirmNewPassword('');
//     setResetError('');
//     setResetInfo('');
//   };

//   const handleSendOtp = async (e) => {
//     e.preventDefault();
//     setResetError('');
//     setResetInfo('');

//     const email = resetEmail.trim();
//     if (!email) {
//       setResetError('Email address is required.');
//       return;
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       setResetError('Enter a valid email address.');
//       return;
//     }

//     setResetLoading(true);
//     try {
//       const res = await authApi.forgotPassword({ email });
//       setResetStep('otp');
//       setResetInfo(res?.message || 'A 6-digit OTP has been sent to your registered email address.');
//       showToast('OTP sent to your email.', 'success');
//     } catch (err) {
//       setResetError(err.message || 'Could not send OTP.');
//     } finally {
//       setResetLoading(false);
//     }
//   };

//   const handleVerifyOtp = async (e) => {
//     e.preventDefault();
//     setResetError('');
//     if (!/^\d{6}$/.test(otpInput.trim())) {
//       setResetError('Enter a valid 6-digit OTP.');
//       return;
//     }

//     setResetLoading(true);
//     try {
//       await authApi.verifyOtp({ email: resetEmail.trim(), otp: otpInput.trim() });
//       setResetStep('newPassword');
//       setResetInfo('OTP verified. Set your new password below.');
//       showToast('OTP verified!', 'success');
//     } catch (err) {
//       setResetError(err.message || 'OTP verification failed.');
//     } finally {
//       setResetLoading(false);
//     }
//   };

//   const handleResetPassword = async (e) => {
//     e.preventDefault();
//     setResetError('');
//     if (!newPassword || newPassword.length < 6) {
//       setResetError('New password must be at least 6 characters.');
//       return;
//     }
//     if (newPassword !== confirmNewPassword) {
//       setResetError('Passwords do not match.');
//       return;
//     }

//     setResetLoading(true);
//     try {
//       await authApi.resetPassword({
//         email: resetEmail.trim(),
//         otp: otpInput.trim(),
//         newPassword,
//       });
//       showToast('Password reset successful! Please log in.', 'success');
//       setShowForgot(false);
//       setForm({ email: resetEmail.trim(), password: '' });
//     } catch (err) {
//       setResetError(err.message || 'Failed to reset password.');
//     } finally {
//       setResetLoading(false);
//     }
//   };

//   return (
//     <div className="auth-wrapper">
//       <div className="card auth-card">
//         {!showForgot ? (
//           <>
//             <div className="auth-header">
//               <h1>Welcome Back</h1>
//               <p>Log in to manage and publish your business website</p>
//             </div>

//             {apiError && (
//               <div className="alert alert-danger" style={{ marginBottom: 16 }}>
//                 <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
//                 <span>{apiError}</span>
//               </div>
//             )}

//             <form
//               onSubmit={handleSubmit}
//               noValidate
//               style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
//             >
//               <div className="form-group">
//                 <label className="form-label" htmlFor="login-email">
//                   Email Address <span className="req">*</span>
//                 </label>
//                 <input
//                   id="login-email"
//                   type="email"
//                   className={`form-input ${errors.email ? 'has-error' : ''}`}
//                   placeholder="you@company.com"
//                   value={form.email}
//                   onChange={(e) => setForm({ ...form, email: e.target.value })}
//                 />
//                 {errors.email && <span className="form-error">{errors.email}</span>}
//               </div>

//               <div className="form-group">
//                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//                   <label className="form-label" htmlFor="login-password">
//                     Password <span className="req">*</span>
//                   </label>
//                   <button
//                     type="button"
//                     onClick={openForgotSection}
//                     style={{
//                       background: 'none',
//                       border: 'none',
//                       padding: 0,
//                       color: 'var(--primary)',
//                       fontSize: '0.82rem',
//                       fontWeight: 600,
//                       cursor: 'pointer',
//                     }}
//                   >
//                     Forgot password?
//                   </button>
//                 </div>
//                 <input
//                   id="login-password"
//                   type="password"
//                   className={`form-input ${errors.password ? 'has-error' : ''}`}
//                   placeholder="••••••••"
//                   value={form.password}
//                   onChange={(e) => setForm({ ...form, password: e.target.value })}
//                 />
//                 {errors.password && <span className="form-error">{errors.password}</span>}
//               </div>

//               <button type="submit" className="btn btn-primary btn-lg" disabled={authLoading}>
//                 {authLoading ? <span className="spinner" /> : <LogIn size={18} />}
//                 {authLoading ? 'Signing in...' : 'Log In'}
//               </button>
//             </form>

//             <p style={{ textAlign: 'center', marginTop: 20, fontSize: '0.9rem', color: 'var(--text-muted)' }}>
//               Don&apos;t have an account?{' '}
//               <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 600 }}>
//                 Create one
//               </Link>
//             </p>
//           </>
//         ) : (
//           <>
//             <div className="auth-header">
//               <h1>Reset Password</h1>
//               <p>
//                 {resetStep === 'email' && 'Enter your registered email to receive a 6-digit OTP'}
//                 {resetStep === 'otp' && `Enter the 6-digit OTP sent to ${resetEmail}`}
//                 {resetStep === 'newPassword' && 'Create a new password for your account'}
//               </p>
//             </div>

//             {resetError && (
//               <div className="alert alert-danger" style={{ marginBottom: 16 }}>
//                 <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} />
//                 <span>{resetError}</span>
//               </div>
//             )}

//             {resetInfo && (
//               <div className="alert alert-success" style={{ marginBottom: 16 }}>
//                 <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: 2 }} />
//                 <span>{resetInfo}</span>
//               </div>
//             )}

//             {resetStep === 'email' && (
//               <form
//                 onSubmit={handleSendOtp}
//                 noValidate
//                 style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
//               >
//                 <div className="form-group">
//                   <label className="form-label" htmlFor="reset-email">
//                     Email Address <span className="req">*</span>
//                   </label>
//                   <input
//                     id="reset-email"
//                     type="email"
//                     className={`form-input ${resetError ? 'has-error' : ''}`}
//                     placeholder="you@company.com"
//                     value={resetEmail}
//                     onChange={(e) => setResetEmail(e.target.value)}
//                   />
//                 </div>

//                 <button type="submit" className="btn btn-primary btn-lg" disabled={resetLoading}>
//                   {resetLoading ? <span className="spinner" /> : <Mail size={18} />}
//                   {resetLoading ? 'Sending OTP...' : 'Send OTP'}
//                 </button>
//               </form>
//             )}

//             {resetStep === 'otp' && (
//               <form
//                 onSubmit={handleVerifyOtp}
//                 noValidate
//                 style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
//               >
//                 <div className="form-group">
//                   <label className="form-label" htmlFor="reset-otp">
//                     6-Digit OTP <span className="req">*</span>
//                   </label>
//                   <input
//                     id="reset-otp"
//                     type="text"
//                     inputMode="numeric"
//                     maxLength={6}
//                     className={`form-input ${resetError ? 'has-error' : ''}`}
//                     placeholder="Enter 6-digit OTP"
//                     value={otpInput}
//                     onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
//                     style={{ letterSpacing: '0.2em', fontWeight: 700, textAlign: 'center' }}
//                   />
//                 </div>

//                 <button type="submit" className="btn btn-primary btn-lg" disabled={resetLoading}>
//                   {resetLoading ? <span className="spinner" /> : <ShieldCheck size={18} />}
//                   {resetLoading ? 'Verifying...' : 'Verify OTP'}
//                 </button>

//                 <button
//                   type="button"
//                   className="btn btn-secondary btn-sm"
//                   disabled={resetLoading}
//                   onClick={handleSendOtp}
//                 >
//                   Resend OTP
//                 </button>
//               </form>
//             )}

//             {resetStep === 'newPassword' && (
//               <form
//                 onSubmit={handleResetPassword}
//                 noValidate
//                 style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
//               >
//                 <div className="form-group">
//                   <label className="form-label" htmlFor="reset-new-password">
//                     New Password <span className="req">*</span>
//                   </label>
//                   <input
//                     id="reset-new-password"
//                     type="password"
//                     className="form-input"
//                     placeholder="Minimum 6 characters"
//                     value={newPassword}
//                     onChange={(e) => setNewPassword(e.target.value)}
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label" htmlFor="reset-confirm-password">
//                     Confirm New Password <span className="req">*</span>
//                   </label>
//                   <input
//                     id="reset-confirm-password"
//                     type="password"
//                     className="form-input"
//                     placeholder="Re-enter new password"
//                     value={confirmNewPassword}
//                     onChange={(e) => setConfirmNewPassword(e.target.value)}
//                   />
//                 </div>

//                 <button type="submit" className="btn btn-primary btn-lg" disabled={resetLoading}>
//                   {resetLoading ? <span className="spinner" /> : <KeyRound size={18} />}
//                   {resetLoading ? 'Updating Password...' : 'Reset Password'}
//                 </button>
//               </form>
//             )}

//             <button
//               type="button"
//               className="btn btn-ghost"
//               style={{ width: '100%', marginTop: 14 }}
//               onClick={() => setShowForgot(false)}
//             >
//               <ArrowLeft size={16} />
//               Back to Log In
//             </button>
//           </>
//         )}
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

  // Validate login fields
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

  // Submit login request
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
              style={{ flexShrink: 0, marginTop: 2 }}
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