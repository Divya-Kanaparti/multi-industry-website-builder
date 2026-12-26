// const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

// export function getAuthToken() {
//   return sessionStorage.getItem('sf_token');
// }

// export function getStoredUser() {
//   try {
//     const raw = sessionStorage.getItem('sf_user');
//     return raw ? JSON.parse(raw) : null;
//   } catch {
//     return null;
//   }
// }

// export async function apiRequest(path, options = {}) {
//   const token = getAuthToken();
//   const headers = {
//     ...(options.body instanceof FormData ? {} : { 'Content-Type': 'application/json' }),
//     ...(token ? { Authorization: `Bearer ${token}` } : {}),
//     ...options.headers,
//   };

//   const response = await fetch(`${API_BASE_URL}${path}`, {
//     ...options,
//     headers,
//   });

//   const contentType = response.headers.get('content-type') || '';
//   const data = contentType.includes('application/json')
//     ? await response.json()
//     : await response.text();

//   if (!response.ok) {
//     const message =
//       (typeof data === 'object' && (data?.message || data?.error)) ||
//       `Request failed with status ${response.status}`;
//     const err = new Error(message);
//     err.status = response.status;
//     throw err;
//   }

//   return data;
// }


const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL ||
  'http://127.0.0.1:8000'
).replace(/\/+$/, '');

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
    response = await fetch(`${API_BASE_URL}${path}`, {
      ...requestOptions,
      headers,
    });
  } catch {
    throw new Error(
      'Unable to connect to the backend server.'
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
    let message = `Request failed with status ${response.status}`;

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