/**
 * Application URL Constants
 * Configured via NEXT_PUBLIC_APP_URL & NEXT_PUBLIC_API_URL environment variables
 */
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://app.fintra.vn'
    : 'http://localhost:3000');

export const LOGIN_URL = `${APP_URL}/login`;
export const REGISTER_URL = `${APP_URL}/register`;

export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://api.fintra.vn/api'
    : 'http://localhost:3001/api');
