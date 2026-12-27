// import {
//   createContext,
//   useContext,
//   useState,
//   useCallback,
// } from 'react';

// import { authApi } from '../api/endpoints';
// import { getAuthToken, getStoredUser } from '../api/client';

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(() => getStoredUser());
//   const [token, setToken] = useState(() => getAuthToken());
//   const [authLoading, setAuthLoading] = useState(false);

//   // Save authenticated session
//   const persistSession = useCallback((nextToken, nextUser) => {
//     sessionStorage.setItem('sf_token', nextToken);

//     sessionStorage.setItem(
//       'sf_user',
//       JSON.stringify(nextUser)
//     );

//     setToken(nextToken);
//     setUser(nextUser);
//   }, []);

//   // Regular login
//   const login = useCallback(
//     async (credentials) => {
//       setAuthLoading(true);

//       try {
//         const res = await authApi.login(credentials);

//         persistSession(res.token, res.user);

//         return res;
//       } finally {
//         setAuthLoading(false);
//       }
//     },
//     [persistSession]
//   );

//   // Regular registration
//   const register = useCallback(
//     async (payload) => {
//       setAuthLoading(true);

//       try {
//         const res = await authApi.register(payload);

//         persistSession(res.token, res.user);

//         return res;
//       } finally {
//         setAuthLoading(false);
//       }
//     },
//     [persistSession]
//   );

//   // Google authentication
//   const loginWithGoogle = useCallback(
//     async (credential, password) => {
//       setAuthLoading(true);

//       try {
//         const payload = {
//           credential,
//           ...(password ? { password } : {}),
//         };

//         const res = await authApi.googleLogin(payload);

//         const nextToken = res.token || res.access_token;

//         if (!nextToken || !res.user) {
//           throw new Error(
//             'Invalid authentication response from the server.'
//           );
//         }

//         persistSession(nextToken, res.user);

//         return res;
//       } finally {
//         setAuthLoading(false);
//       }
//     },
//     [persistSession]
//   );

//   // Logout
//   const logout = useCallback(() => {
//     sessionStorage.removeItem('sf_token');
//     sessionStorage.removeItem('sf_user');

//     setToken(null);
//     setUser(null);
//   }, []);

//   const isAuthenticated = Boolean(token && user);

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         token,
//         isAuthenticated,
//         authLoading,
//         login,
//         register,
//         loginWithGoogle,
//         logout,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   const ctx = useContext(AuthContext);

//   if (!ctx) {
//     throw new Error(
//       'useAuth must be used inside AuthProvider'
//     );
//   }

//   return ctx;
// }


import {
  createContext,
  useContext,
  useState,
  useCallback,
} from 'react';

import { authApi } from '../api/endpoints';
import { getAuthToken, getStoredUser } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser());
  const [token, setToken] = useState(() => getAuthToken());
  const [authLoading, setAuthLoading] = useState(false);

  // Save authenticated session
  const persistSession = useCallback((nextToken, nextUser) => {
    sessionStorage.setItem('sf_token', nextToken);

    sessionStorage.setItem(
      'sf_user',
      JSON.stringify(nextUser)
    );

    setToken(nextToken);
    setUser(nextUser);
  }, []);

  // Regular login
  const login = useCallback(
    async (credentials) => {
      setAuthLoading(true);

      try {
        const res = await authApi.login(credentials);

        persistSession(res.token, res.user);

        return res;
      } finally {
        setAuthLoading(false);
      }
    },
    [persistSession]
  );

  // Regular registration without automatic login
  const register = useCallback(
    async (payload) => {
      setAuthLoading(true);

      try {
        const res = await authApi.register(payload);

        // Account is created without saving a login session
        return res;
      } finally {
        setAuthLoading(false);
      }
    },
    []
  );

  // Google authentication
  const loginWithGoogle = useCallback(
    async (credential, password) => {
      setAuthLoading(true);

      try {
        const payload = {
          credential,
          ...(password ? { password } : {}),
        };

        const res = await authApi.googleLogin(payload);

        const nextToken = res.token || res.access_token;

        if (!nextToken || !res.user) {
          throw new Error(
            'Invalid authentication response from the server.'
          );
        }

        persistSession(nextToken, res.user);

        return res;
      } finally {
        setAuthLoading(false);
      }
    },
    [persistSession]
  );

  // Logout
  const logout = useCallback(() => {
    sessionStorage.removeItem('sf_token');
    sessionStorage.removeItem('sf_user');

    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = Boolean(token && user);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated,
        authLoading,
        login,
        register,
        loginWithGoogle,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);

  if (!ctx) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return ctx;
}