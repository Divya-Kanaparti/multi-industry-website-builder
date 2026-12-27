// import { useState, useRef, useEffect } from 'react';
// import { GoogleLogin } from '@react-oauth/google';
// import { useNavigate } from 'react-router-dom';

// import {
//   AlertCircle,
//   Eye,
//   EyeOff,
//   Link2,
// } from 'lucide-react';

// import { useAuth } from '../context/AuthContext';
// import { useToast } from './Toast';

// export default function GoogleSignIn({
//   redirectTo = '/dashboard',
// }) {
//   const { loginWithGoogle, authLoading } = useAuth();
//   const { showToast } = useToast();

//   const navigate = useNavigate();

//   const [error, setError] = useState('');
//   const [pendingCredential, setPendingCredential] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);

//   const containerRef = useRef(null);
//   const submittingRef = useRef(false);

//   const [buttonWidth, setButtonWidth] = useState(250);

//   // Responsive Google button width
//   useEffect(() => {
//     if (!containerRef.current) return;

//     const element = containerRef.current;

//     const updateWidth = () => {
//       setButtonWidth(
//         Math.min(400, Math.floor(element.clientWidth))
//       );
//     };

//     updateWidth();

//     const observer = new ResizeObserver(updateWidth);

//     observer.observe(element);

//     return () => observer.disconnect();
//   }, []);

//   // Authenticate with backend
//   const authenticate = async (
//     credential,
//     localPassword
//   ) => {
//     if (submittingRef.current || authLoading) return;

//     submittingRef.current = true;
//     setError('');

//     try {
//       await loginWithGoogle(
//         credential,
//         localPassword
//       );

//       setPendingCredential('');
//       setPassword('');
//       setShowPassword(false);

//       showToast(
//         'Signed in with Google successfully!',
//         'success'
//       );

//       navigate(redirectTo, {
//         replace: true,
//       });

//     } catch (err) {
//       if (
//         err.message === 'GOOGLE_LINK_PASSWORD_REQUIRED'
//       ) {
//         setPendingCredential(credential);
//       } else {
//         setError(
//           err.message ||
//             'Google sign-in failed. Please try again.'
//         );
//       }

//       setPassword('');
//       setShowPassword(false);

//     } finally {
//       submittingRef.current = false;
//     }
//   };

//   // Successful Google account selection
//   const handleGoogleSuccess = async (response) => {
//     if (!response.credential) {
//       setError(
//         'Google did not return a valid credential.'
//       );

//       return;
//     }

//     await authenticate(response.credential);
//   };

//   // Link an existing SiteForge account
//   const handleLinkAccount = async (e) => {
//     e.preventDefault();

//     if (!password) {
//       setError(
//         'Enter your existing SiteForge password.'
//       );

//       return;
//     }

//     await authenticate(
//       pendingCredential,
//       password
//     );
//   };

//   // Cancel account linking
//   const cancelLink = () => {
//     setPendingCredential('');
//     setPassword('');
//     setShowPassword(false);
//     setError('');
//   };

//   // Hide Google sign-in if not configured
//   if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
//     return null;
//   }

//   return (
//     <div
//       style={{
//         marginTop: 24,
//         width: '100%',
//         minWidth: 0,
//       }}
//     >

//       {/* Divider */}
//       <div
//         style={{
//           display: 'flex',
//           alignItems: 'center',
//           gap: 12,
//           marginBottom: 20,
//           color: 'var(--text-muted)',
//           fontSize: '0.85rem',
//         }}
//       >
//         <span
//           style={{
//             flex: 1,
//             height: 1,
//             background: 'currentColor',
//             opacity: 0.2,
//           }}
//         />

//         <span>or</span>

//         <span
//           style={{
//             flex: 1,
//             height: 1,
//             background: 'currentColor',
//             opacity: 0.2,
//           }}
//         />
//       </div>

//       {/* Error message */}
//       {error && (
//         <div
//           className="alert alert-danger"
//           role="alert"
//           style={{
//             marginBottom: 16,
//           }}
//         >
//           <AlertCircle
//             size={18}
//             style={{
//               flexShrink: 0,
//             }}
//           />

//           <span>{error}</span>
//         </div>
//       )}

//       <div
//         ref={containerRef}
//         style={{
//           width: '100%',
//           minWidth: 0,
//         }}
//       >

//         {!pendingCredential ? (

//           /* Official Google Sign-In button */
//           <div
//             style={{
//               display: 'flex',
//               justifyContent: 'center',
//               width: '100%',
//               opacity: authLoading ? 0.6 : 1,
//               pointerEvents: authLoading
//                 ? 'none'
//                 : 'auto',
//             }}
//           >
//             {buttonWidth > 0 && (
//               <GoogleLogin
//                 onSuccess={handleGoogleSuccess}
//                 onError={() =>
//                   setError(
//                     'Google sign-in was unsuccessful. Please try again.'
//                   )
//                 }
//                 text="continue_with"
//                 theme="outline"
//                 size="large"
//                 shape="rectangular"
//                 logo_alignment="left"
//                 width={String(buttonWidth)}
//                 ux_mode="popup"
//                 useOneTap={false}
//                 auto_select={false}
//               />
//             )}
//           </div>

//         ) : (

//           /* Existing SiteForge account linking */
//           <form
//             onSubmit={handleLinkAccount}
//             style={{
//               display: 'flex',
//               flexDirection: 'column',
//               gap: 14,
//             }}
//           >
//             <div>
//               <h3
//                 style={{
//                   marginBottom: 8,
//                 }}
//               >
//                 Link Your Existing Account
//               </h3>

//               <p
//                 style={{
//                   color: 'var(--text-muted)',
//                   fontSize: '0.85rem',
//                   lineHeight: 1.6,
//                 }}
//               >
//                 A SiteForge account already exists with
//                 this email. Enter your existing SiteForge
//                 password to connect your Google account.
//               </p>
//             </div>

//             {/* Existing password field */}
//             <div className="form-group">
//               <label
//                 className="form-label"
//                 htmlFor="google-link-password"
//               >
//                 SiteForge Password
//                 <span className="req"> *</span>
//               </label>

//               <div
//                 style={{
//                   position: 'relative',
//                   width: '100%',
//                 }}
//               >
//                 <input
//                   id="google-link-password"
//                   type={
//                     showPassword ? 'text' : 'password'
//                   }
//                   className="form-input"
//                   autoComplete="current-password"
//                   placeholder="Enter your SiteForge password"
//                   value={password}
//                   onChange={(e) =>
//                     setPassword(e.target.value)
//                   }
//                   disabled={authLoading}
//                   required
//                   style={{
//                     width: '100%',
//                     boxSizing: 'border-box',
//                     paddingRight: 48,
//                   }}
//                 />

//                 <button
//                   type="button"
//                   aria-label={
//                     showPassword
//                       ? 'Hide password'
//                       : 'Show password'
//                   }
//                   title={
//                     showPassword
//                       ? 'Hide password'
//                       : 'Show password'
//                   }
//                   aria-controls="google-link-password"
//                   onClick={() =>
//                     setShowPassword((prev) => !prev)
//                   }
//                   disabled={authLoading}
//                   style={{
//                     position: 'absolute',
//                     right: 4,
//                     top: '50%',
//                     transform: 'translateY(-50%)',
//                     background: 'transparent',
//                     border: 'none',
//                     color: 'var(--text-muted, #64748b)',
//                     cursor: 'pointer',
//                     width: 40,
//                     height: 40,
//                     display: 'flex',
//                     alignItems: 'center',
//                     justifyContent: 'center',
//                     padding: 0,
//                     borderRadius: 6,
//                   }}
//                 >
//                   {showPassword ? (
//                     <EyeOff size={20} />
//                   ) : (
//                     <Eye size={20} />
//                   )}
//                 </button>
//               </div>
//             </div>

//             {/* Link account */}
//             <button
//               type="submit"
//               className="btn btn-primary"
//               disabled={authLoading}
//             >
//               {authLoading ? (
//                 <span className="spinner" />
//               ) : (
//                 <Link2 size={18} />
//               )}

//               {authLoading
//                 ? 'Linking Account...'
//                 : 'Link Account & Continue'}
//             </button>

//             {/* Cancel linking */}
//             <button
//               type="button"
//               className="btn btn-outline"
//               onClick={cancelLink}
//               disabled={authLoading}
//             >
//               Cancel
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }

import { useState, useRef, useEffect } from 'react';
import { GoogleLogin } from '@react-oauth/google';
import { useNavigate } from 'react-router-dom';

import {
  AlertCircle,
  Eye,
  EyeOff,
  Link2,
} from 'lucide-react';

import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';

export default function GoogleSignIn({
  redirectTo = '/dashboard',
}) {
  const {
    loginWithGoogle,
    authLoading,
    logout,
  } = useAuth();
  const { showToast } = useToast();

  const navigate = useNavigate();

  const [error, setError] = useState('');
  const [pendingCredential, setPendingCredential] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const containerRef = useRef(null);
  const submittingRef = useRef(false);

  const [buttonWidth, setButtonWidth] = useState(250);

  // Responsive Google button width
  useEffect(() => {
    if (!containerRef.current) return;

    const element = containerRef.current;

    const updateWidth = () => {
      setButtonWidth(
        Math.min(400, Math.floor(element.clientWidth))
      );
    };

    updateWidth();

    const observer = new ResizeObserver(updateWidth);

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  // Authenticate with backend
  const authenticate = async (
    credential,
    localPassword
  ) => {
    if (submittingRef.current || authLoading) return;

    submittingRef.current = true;
    setError('');

    try {
      await loginWithGoogle(
        credential,
        localPassword
      );

      setPendingCredential('');
      setPassword('');
      setShowPassword(false);

      // Registration should require a separate login
      if (redirectTo === '/login') {
        logout();

        showToast(
          'Google account setup successful! Please log in.',
          'success'
        );

        navigate('/login', {
          replace: true,
        });

        return;
      }

      // Regular Google login
      showToast(
        'Signed in with Google successfully!',
        'success'
      );

      navigate(redirectTo, {
        replace: true,
      });

    } catch (err) {
      if (
        err.message === 'GOOGLE_LINK_PASSWORD_REQUIRED'
      ) {
        setPendingCredential(credential);
      } else {
        setError(
          err.message ||
            'Google sign-in failed. Please try again.'
        );
      }

      setPassword('');
      setShowPassword(false);

    } finally {
      submittingRef.current = false;
    }
  };

  // Successful Google account selection
  const handleGoogleSuccess = async (response) => {
    if (!response.credential) {
      setError(
        'Google did not return a valid credential.'
      );

      return;
    }

    await authenticate(response.credential);
  };

  // Link an existing SiteForge account
  const handleLinkAccount = async (e) => {
    e.preventDefault();

    if (!password) {
      setError(
        'Enter your existing SiteForge password.'
      );

      return;
    }

    await authenticate(
      pendingCredential,
      password
    );
  };

  // Cancel account linking
  const cancelLink = () => {
    setPendingCredential('');
    setPassword('');
    setShowPassword(false);
    setError('');
  };

  // Hide Google sign-in if not configured
  if (!import.meta.env.VITE_GOOGLE_CLIENT_ID) {
    return null;
  }

  return (
    <div
      style={{
        marginTop: 24,
        width: '100%',
        minWidth: 0,
      }}
    >

      {/* Divider */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 20,
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
        }}
      >
        <span
          style={{
            flex: 1,
            height: 1,
            background: 'currentColor',
            opacity: 0.2,
          }}
        />

        <span>or</span>

        <span
          style={{
            flex: 1,
            height: 1,
            background: 'currentColor',
            opacity: 0.2,
          }}
        />
      </div>

      {/* Error message */}
      {error && (
        <div
          className="alert alert-danger"
          role="alert"
          style={{
            marginBottom: 16,
          }}
        >
          <AlertCircle
            size={18}
            style={{
              flexShrink: 0,
            }}
          />

          <span>{error}</span>
        </div>
      )}

      <div
        ref={containerRef}
        style={{
          width: '100%',
          minWidth: 0,
        }}
      >

        {!pendingCredential ? (

          /* Official Google Sign-In button */
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              width: '100%',
              opacity: authLoading ? 0.6 : 1,
              pointerEvents: authLoading
                ? 'none'
                : 'auto',
            }}
          >
            {buttonWidth > 0 && (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={() =>
                  setError(
                    'Google sign-in was unsuccessful. Please try again.'
                  )
                }
                text="continue_with"
                theme="outline"
                size="large"
                shape="rectangular"
                logo_alignment="left"
                width={String(buttonWidth)}
                ux_mode="popup"
                useOneTap={false}
                auto_select={false}
              />
            )}
          </div>

        ) : (

          /* Existing SiteForge account linking */
          <form
            onSubmit={handleLinkAccount}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div>
              <h3
                style={{
                  marginBottom: 8,
                }}
              >
                Link Your Existing Account
              </h3>

              <p
                style={{
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem',
                  lineHeight: 1.6,
                }}
              >
                A SiteForge account already exists with
                this email. Enter your existing SiteForge
                password to connect your Google account.
              </p>
            </div>

            {/* Existing password field */}
            <div className="form-group">
              <label
                className="form-label"
                htmlFor="google-link-password"
              >
                SiteForge Password
                <span className="req"> *</span>
              </label>

              <div
                style={{
                  position: 'relative',
                  width: '100%',
                }}
              >
                <input
                  id="google-link-password"
                  type={
                    showPassword ? 'text' : 'password'
                  }
                  className="form-input"
                  autoComplete="current-password"
                  placeholder="Enter your SiteForge password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  disabled={authLoading}
                  required
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    paddingRight: 48,
                  }}
                />

                <button
                  type="button"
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
                  aria-controls="google-link-password"
                  onClick={() =>
                    setShowPassword((prev) => !prev)
                  }
                  disabled={authLoading}
                  style={{
                    position: 'absolute',
                    right: 4,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-muted, #64748b)',
                    cursor: 'pointer',
                    width: 40,
                    height: 40,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: 0,
                    borderRadius: 6,
                  }}
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* Link account */}
            <button
              type="submit"
              className="btn btn-primary"
              disabled={authLoading}
            >
              {authLoading ? (
                <span className="spinner" />
              ) : (
                <Link2 size={18} />
              )}

              {authLoading
                ? 'Linking Account...'
                : 'Link Account & Continue'}
            </button>

            {/* Cancel linking */}
            <button
              type="button"
              className="btn btn-outline"
              onClick={cancelLink}
              disabled={authLoading}
            >
              Cancel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
