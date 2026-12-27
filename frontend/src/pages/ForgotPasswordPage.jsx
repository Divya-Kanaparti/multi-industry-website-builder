import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import {
  AlertCircle,
  ArrowLeft,
  Mail,
  ShieldCheck,
  LockKeyhole,
  CheckCircle2,
  Eye,
  EyeOff,
  RefreshCw,
} from 'lucide-react';

import { authApi } from '../api/endpoints';

const RESEND_SECONDS = 60;

const formStyle = {
  display: 'flex',
  flexDirection: 'column',
  gap: 16,
};


// Reusable password input
function PasswordField({
  id,
  label,
  value,
  onChange,
  disabled,
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="form-group">
      <label className="form-label" htmlFor={id}>
        {label} <span className="req">*</span>
      </label>

      <div style={{ position: 'relative' }}>
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          className="form-input"
          autoComplete="new-password"
          placeholder={`Enter ${label.toLowerCase()}`}
          value={value}
          onChange={onChange}
          disabled={disabled}
          minLength={8}
          maxLength={128}
          required
          style={{ paddingRight: 48, width: '100%' }}
        />

        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={
            visible ? 'Hide password' : 'Show password'
          }
          disabled={disabled}
          style={{
            position: 'absolute',
            right: 14,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            color: 'var(--text-muted)',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          {visible ? (
            <EyeOff size={18} />
          ) : (
            <Eye size={18} />
          )}
        </button>
      </div>
    </div>
  );
}


export default function ForgotPasswordPage() {
  const [step, setStep] = useState(1);

  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');

  const [resetToken, setResetToken] = useState('');

  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] =
    useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [resendUntil, setResendUntil] = useState(0);
  const [countdown, setCountdown] = useState(0);


  // Resend countdown timer
  useEffect(() => {
    if (!resendUntil) return;

    const updateCountdown = () => {
      const remaining = Math.max(
        0,
        Math.ceil((resendUntil - Date.now()) / 1000)
      );

      setCountdown(remaining);
    };

    updateCountdown();

    const timer = window.setInterval(
      updateCountdown,
      1000
    );

    return () => window.clearInterval(timer);
  }, [resendUntil]);


  // Start resend countdown
  const startCountdown = () => {
    setCountdown(RESEND_SECONDS);

    setResendUntil(
      Date.now() + RESEND_SECONDS * 1000
    );
  };


  // Clear previous feedback
  const clearFeedback = () => {
    setError('');
    setMessage('');
  };


  // STEP 1: Send OTP
  const handleSendOtp = async (e) => {
    e.preventDefault();

    if (loading) return;

    clearFeedback();

    const cleanEmail = email.trim();

    if (!cleanEmail) {
      setError('Email address is required.');
      return;
    }

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)
    ) {
      setError('Enter a valid email address.');
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.forgotPassword({
        email: cleanEmail,
      });

      setEmail(cleanEmail);
      setOtp('');
      setResetToken('');

      setMessage(
        response.message ||
          'If your email is registered, an OTP will be sent.'
      );

      startCountdown();

      setStep(2);

    } catch (err) {
      setError(
        err.message ||
          'Unable to send OTP. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };


  // Resend OTP
  const handleResendOtp = async () => {
    if (loading || countdown > 0) return;

    clearFeedback();
    setLoading(true);

    try {
      const response = await authApi.forgotPassword({
        email,
      });

      setOtp('');
      setResetToken('');

      setMessage(
        response.message ||
          'If eligible, a new OTP will be sent.'
      );

      startCountdown();

    } catch (err) {
      setError(
        err.message || 'Unable to resend OTP.'
      );
    } finally {
      setLoading(false);
    }
  };


  // STEP 2: Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    if (loading) return;

    clearFeedback();

    if (!/^\d{6}$/.test(otp)) {
      setError('Enter a valid six-digit OTP.');
      return;
    }

    setLoading(true);

    try {
      const response = await authApi.verifyOtp({
        email,
        otp,
      });

      if (!response.reset_token) {
        throw new Error(
          'Reset token unavailable. Request a new OTP.'
        );
      }

      // Keep reset token only in component memory
      setResetToken(response.reset_token);
      setOtp('');

      setMessage('OTP verified successfully.');

      setStep(3);

    } catch (err) {
      setError(
        err.message || 'OTP verification failed.'
      );
    } finally {
      setLoading(false);
    }
  };


  // STEP 3: Reset password
  const handleResetPassword = async (e) => {
    e.preventDefault();

    if (loading) return;

    clearFeedback();

    if (!password || !confirmPassword) {
      setError('Complete both password fields.');
      return;
    }

    if (Array.from(password).length < 8) {
      setError('Password must contain at least 8 characters.');
      return;
    }

    if (password.length > 128) {
      setError('Password cannot exceed 128 characters.');
      return;
    }

    if (!/[A-Z]/.test(password)) {
      setError('Include at least one uppercase letter.');
      return;
    }

    if (!/[a-z]/.test(password)) {
      setError('Include at least one lowercase letter.');
      return;
    }

    if (!/[0-9]/.test(password)) {
      setError('Include at least one number.');
      return;
    }

    if (!/[\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]/.test(password)) {
      setError('Include at least one special character, such as @, # or !.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (!resetToken) {
      setError(
        'Reset session expired. Request a new OTP.'
      );
      return;
    }

    setLoading(true);

    try {
      await authApi.resetPassword({
        email,
        reset_token: resetToken,
        new_password: password,
      });

      // Clear sensitive values after successful reset
      setResetToken('');
      setPassword('');
      setConfirmPassword('');
      setOtp('');

      setMessage('');
      setStep(4);

    } catch (err) {
      setError(
        err.message ||
          'Unable to reset password. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };


  // Return to email step
  const restartRecovery = () => {
    setOtp('');
    setResetToken('');
    setPassword('');
    setConfirmPassword('');

    clearFeedback();

    setStep(1);
  };


  const headings = {
    1: {
      title: 'Forgot Password?',
      description:
        'Enter your registered email to reset your password.',
      icon: Mail,
    },

    2: {
      title: 'Verify OTP',
      description:
        'Enter the six-digit code sent to your email.',
      icon: ShieldCheck,
    },

    3: {
      title: 'Reset Password',
      description:
        'Choose a new password for your SiteForge account.',
      icon: LockKeyhole,
    },

    4: {
      title: 'Password Reset Successful!',
      description:
        'You can now log in with your new password.',
      icon: CheckCircle2,
    },
  };

  const HeadingIcon = headings[step].icon;


  return (
    <div className="auth-wrapper">
      <div className="card auth-card">

        {/* Page heading */}
        <div className="auth-header">

          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: '50%',
              background:
                step === 4 ? '#ecfdf5' : '#eff6ff',
              color:
                step === 4 ? '#059669' : 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px',
            }}
          >
            <HeadingIcon size={30} />
          </div>

          <h1>{headings[step].title}</h1>

          <p>{headings[step].description}</p>
        </div>


        {/* Progress indicator */}
        {step < 4 && (
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: 10,
              marginBottom: 24,
            }}
          >
            {['Email', 'Verify OTP', 'Reset'].map(
              (label, index) => (
                <div
                  key={label}
                  aria-current={
                    step === index + 1
                      ? 'step'
                      : undefined
                  }
                  style={{
                    flex: 1,
                    textAlign: 'center',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color:
                      step >= index + 1
                        ? 'var(--primary)'
                        : 'var(--text-muted)',
                    borderBottom:
                      step >= index + 1
                        ? '3px solid var(--primary)'
                        : '3px solid #e5e7eb',
                    paddingBottom: 10,
                  }}
                >
                  {index + 1}. {label}
                </div>
              )
            )}
          </div>
        )}


        {/* Error message */}
        {error && (
          <div
            className="alert alert-danger"
            role="alert"
            style={{ marginBottom: 16 }}
          >
            <AlertCircle
              size={18}
              style={{ flexShrink: 0 }}
            />

            <span>{error}</span>
          </div>
        )}


        {/* Information message */}
        {message && (
          <div
            role="status"
            style={{
              display: 'flex',
              gap: 10,
              padding: 12,
              marginBottom: 16,
              background: '#eff6ff',
              border: '1px solid #bfdbfe',
              borderRadius: 8,
              color: '#1d4ed8',
              fontSize: '0.9rem',
            }}
          >
            <CheckCircle2
              size={18}
              style={{ flexShrink: 0 }}
            />

            <span>{message}</span>
          </div>
        )}


        {/* STEP 1: Email */}
        {step === 1 && (
          <form
            onSubmit={handleSendOtp}
            style={formStyle}
            noValidate
          >
            <div className="form-group">

              <label
                className="form-label"
                htmlFor="forgot-email"
              >
                Email Address{' '}
                <span className="req">*</span>
              </label>

              <input
                id="forgot-email"
                type="email"
                autoComplete="email"
                className="form-input"
                placeholder="you@company.com"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                disabled={loading}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? (
                <span className="spinner" />
              ) : (
                <Mail size={18} />
              )}

              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        )}


        {/* STEP 2: OTP verification */}
        {step === 2 && (
          <form
            onSubmit={handleVerifyOtp}
            style={formStyle}
            noValidate
          >
            <div
              style={{
                textAlign: 'center',
                fontSize: '0.9rem',
                overflowWrap: 'anywhere',
              }}
            >
              <strong>{email}</strong>

              <button
                type="button"
                onClick={restartRecovery}
                className="btn btn-outline"
                disabled={loading}
                style={{
                  display: 'block',
                  margin: '10px auto 0',
                }}
              >
                Change Email
              </button>
            </div>


            <div className="form-group">
              <label
                className="form-label"
                htmlFor="reset-otp"
              >
                Verification Code{' '}
                <span className="req">*</span>
              </label>

              <input
                id="reset-otp"
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                className="form-input"
                placeholder="000000"
                value={otp}
                onChange={(e) =>
                  setOtp(
                    e.target.value
                      .replace(/\D/g, '')
                      .slice(0, 6)
                  )
                }
                disabled={loading}
                style={{
                  textAlign: 'center',
                  fontSize: '1.5rem',
                  letterSpacing: '0.4rem',
                  fontWeight: 700,
                }}
              />

              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--text-muted)',
                  marginTop: 8,
                }}
              >
                The OTP is valid for 5 minutes.
              </p>
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading || otp.length !== 6}
            >
              {loading ? (
                <span className="spinner" />
              ) : (
                <ShieldCheck size={18} />
              )}

              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>

            <div
              style={{
                textAlign: 'center',
                fontSize: '0.9rem',
              }}
            >
              Didn't receive an OTP?

              <button
                type="button"
                className="btn btn-outline"
                onClick={handleResendOtp}
                disabled={loading || countdown > 0}
                style={{
                  display: 'flex',
                  margin: '10px auto 0',
                }}
              >
                <RefreshCw size={16} />

                {countdown > 0
                  ? `Resend OTP in ${countdown}s`
                  : 'Resend OTP'}
              </button>
            </div>
          </form>
        )}


        {/* STEP 3: New password */}
        {step === 3 && (
          <form
            onSubmit={handleResetPassword}
            style={formStyle}
            noValidate
          >
            <PasswordField
              id="new-password"
              label="New Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              disabled={loading}
            />

            <PasswordField
              id="confirm-new-password"
              label="Confirm Password"
              value={confirmPassword}
              onChange={(e) =>
                setConfirmPassword(e.target.value)
              }
              disabled={loading}
            />

            <p
              style={{
                fontSize: '0.8rem',
                color: 'var(--text-muted)',
              }}
            >
              Use 8–128 characters, including uppercase, lowercase,
              a number and a special character (e.g. @, #, !).
            </p>

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
            >
              {loading ? (
                <span className="spinner" />
              ) : (
                <LockKeyhole size={18} />
              )}

              {loading
                ? 'Resetting Password...'
                : 'Reset Password'}
            </button>

            <button
              type="button"
              className="btn btn-outline"
              disabled={loading}
              onClick={restartRecovery}
            >
              Request New OTP
            </button>
          </form>
        )}


        {/* STEP 4: Success */}
        {step === 4 && (
          <div
            style={{
              textAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            <p style={{ color: 'var(--text-muted)' }}>
              Your password has been updated successfully.
            </p>

            <Link
              to="/login"
              className="btn btn-primary btn-lg"
            >
              <ArrowLeft size={18} />

              Back to Login
            </Link>
          </div>
        )}


        {/* Back to login */}
        {step < 4 && (
          <div
            style={{
              textAlign: 'center',
              marginTop: 24,
            }}
          >
            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                color: 'var(--primary)',
                fontWeight: 600,
                fontSize: '0.9rem',
              }}
            >
              <ArrowLeft size={16} />

              Back to Login
            </Link>
          </div>
        )}

      </div>
    </div>
  );
}