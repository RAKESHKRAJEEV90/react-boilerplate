/**
 * Application configuration from environment variables
 */
export const config = {
  // Authentication configuration
  enableLogin: import.meta.env.VITE_ENABLE_LOGIN === 'true',
  
  // API configuration
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  
  // PWA configuration
  enablePWA: import.meta.env.VITE_ENABLE_PWA === 'true',
};