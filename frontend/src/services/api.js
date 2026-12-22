/**
 * Base API Client (src/services/api.js)
 * Owner: Member 1 (Platform Frontend) & Member 4 (Database & Deployment)
 *
 * TODO: What to implement in this file:
 * 1. Create an `axios` instance with `baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:8000/api"`.
 * 2. Request interceptor: Automatically attach `Authorization: Bearer <token>` from `localStorage` (if present).
 * 3. Response interceptor: Handle 401 Unauthorized (clear expired token / redirect to `/login` when on protected pages).
 */
