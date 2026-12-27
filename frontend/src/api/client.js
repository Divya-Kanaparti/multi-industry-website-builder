// const API_BASE_URL = (
//   import.meta.env.VITE_API_BASE_URL ||
//   'http://127.0.0.1:8000'
// ).replace(/\/+$/, '');

// // Get JWT authentication token
// export function getAuthToken() {
//   return sessionStorage.getItem('sf_token');
// }

// // Get stored logged-in user
// export function getStoredUser() {
//   try {
//     const raw = sessionStorage.getItem('sf_user');
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// }

// // Common API request function
// export async function apiRequest(path, options = {}) {
//   const { auth = true, ...requestOptions } = options;

//   const token = auth ? getAuthToken() : null;

//   const headers = {
//     Accept: 'application/json',

//     ...(requestOptions.body &&
//     !(requestOptions.body instanceof FormData)
//       ? { 'Content-Type': 'application/json' }
//       : {}),

//     ...(token
//       ? { Authorization: `Bearer ${token}` }
//       : {}),

//     ...requestOptions.headers,
//   };

//   let response;

//   // Send request to FastAPI backend
//   try {
//     response = await fetch(`${API_BASE_URL}${path}`, {
//       ...requestOptions,
//       headers,
//     });
//   } catch {
//     throw new Error(
//       'Unable to connect to the backend server.'
//     );
//   }

//   // Handle successful DELETE requests
//   if (response.status === 204) {
//     return null;
//   }

//   // Read response
//   const contentType =
//     response.headers.get('content-type') || '';

//   const data = contentType.includes('application/json')
//     ? await response.json()
//     : await response.text();

//   // Handle backend errors
//   if (!response.ok) {
//     let message = `Request failed with status ${response.status}`;

//     if (typeof data?.detail === 'string') {
//       message = data.detail;
//     } else if (Array.isArray(data?.detail)) {
//       message = data.detail
//         .map((error) => {
//           const field = (error.loc || [])
//             .filter((item) => item !== 'body')
//             .join('.');

//           return `${field}: ${error.msg}`;
//         })
//         .join('\n');
//     } else if (data?.message) {
//       message = data.message;
//     }

//     const error = new Error(message);
//     error.status = response.status;

//     throw error;
//   }

//   // Ensure valid API response
//   if (!contentType.includes('application/json')) {
//     throw new Error(
//       'Expected a JSON response from the backend.'
//     );
//   }

//   return data;
// }

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:8000'
).replace(/\/+$/, '');

const BACKEND_WAIT_TIMEOUT = 120000;
const REQUEST_TIMEOUT = 120000;
const RETRY_INTERVAL = 3000;
const HEALTH_CACHE_DURATION = 60000;

let backendReadyPromise = null;
let lastHealthyAt = 0;

// Delay utility
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Fetch with timeout
async function fetchWithTimeout(
  url,
  options = {},
  timeout = REQUEST_TIMEOUT
) {
  const controller = new AbortController();
  const originalSignal = options.signal;

  const abortRequest = () => controller.abort();

  if (originalSignal?.aborted) {
    controller.abort();
  } else {
    originalSignal?.addEventListener(
      'abort',
      abortRequest,
      { once: true }
    );
  }

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    return await fetch(url, {
      ...options,
      signal: controller.signal,
    });
  } finally {
    clearTimeout(timeoutId);

    originalSignal?.removeEventListener(
      'abort',
      abortRequest
    );
  }
}

// Wait for Render backend to become available
export async function ensureBackendReady() {
  if (
    lastHealthyAt &&
    Date.now() - lastHealthyAt < HEALTH_CACHE_DURATION
  ) {
    return true;
  }

  // Reuse an existing health check
  if (backendReadyPromise) {
    return backendReadyPromise;
  }

  backendReadyPromise = (async () => {
    const deadline = Date.now() + BACKEND_WAIT_TIMEOUT;

    while (Date.now() < deadline) {
      try {
        const remainingTime = deadline - Date.now();

        const response = await fetchWithTimeout(
          `${API_BASE_URL}/api/health`,
          {
            method: 'GET',
            cache: 'no-store',
          },
          Math.min(60000, remainingTime)
        );

        if (response.ok) {
          const data = await response.json();

          if (data.status === 'ok') {
            lastHealthyAt = Date.now();
            return true;
          }
        }
      } catch {
        // Backend may still be starting.
      }

      const remainingTime = deadline - Date.now();

      if (remainingTime > 0) {
        await delay(
          Math.min(RETRY_INTERVAL, remainingTime)
        );
      }
    }

    throw new Error(
      'The backend server is temporarily unavailable. ' +
      'Please try again in a few moments.'
    );
  })();

  try {
    return await backendReadyPromise;
  } finally {
    backendReadyPromise = null;
  }
}

// Get JWT authentication token
export function getAuthToken() {
  return sessionStorage.getItem('sf_token');
}

// Get stored logged-in user
export function getStoredUser() {
  try {
    const raw = sessionStorage.getItem('sf_user');
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

// Common API request function
export async function apiRequest(path, options = {}) {
  const { auth = true, ...requestOptions } = options;

  // Wait until the backend is available
  await ensureBackendReady();

  const token = auth ? getAuthToken() : null;

  const headers = {
    Accept: 'application/json',

    ...(requestOptions.body &&
    !(requestOptions.body instanceof FormData)
      ? { 'Content-Type': 'application/json' }
      : {}),

    ...(token
      ? { Authorization: `Bearer ${token}` }
      : {}),

    ...requestOptions.headers,
  };

  let response;

  // Send request to FastAPI backend
  try {
    response = await fetchWithTimeout(
      `${API_BASE_URL}${path}`,
      {
        ...requestOptions,
        headers,
      }
    );
  } catch (error) {
    lastHealthyAt = 0;

    if (error.name === 'AbortError') {
      throw new Error(
        'The server request timed out or was cancelled. ' +
        'Please try again.'
      );
    }

    throw new Error(
      'Unable to connect to the backend server. ' +
      'Please try again in a few moments.'
    );
  }

  // Handle unavailable backend
  if ([502, 503, 504].includes(response.status)) {
    lastHealthyAt = 0;

    throw new Error(
      'The backend server is temporarily unavailable. ' +
      'Please try again shortly.'
    );
  }

  // Handle successful DELETE requests
  if (response.status === 204) {
    return null;
  }

  // Read response
  const contentType =
    response.headers.get('content-type') || '';

  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  // Handle backend errors
  if (!response.ok) {
    let message =
      `Request failed with status ${response.status}`;

    if (typeof data?.detail === 'string') {
      message = data.detail;
    } else if (Array.isArray(data?.detail)) {
      message = data.detail
        .map((error) => {
          const field = (error.loc || [])
            .filter((item) => item !== 'body')
            .join('.');

          return `${field}: ${error.msg}`;
        })
        .join('\n');
    } else if (data?.message) {
      message = data.message;
    }

    const error = new Error(message);
    error.status = response.status;

    throw error;
  }

  // Ensure valid API response
  if (!contentType.includes('application/json')) {
    throw new Error(
      'Expected a JSON response from the backend.'
    );
  }

  return data;
}