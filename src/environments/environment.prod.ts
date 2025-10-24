/**
 * Production environment configuration
 */
export const environment = {
  production: true,
  apiUrl: '/api/v1', // Assumes API is proxied through same domain
  apiTimeout: 30000,
};
