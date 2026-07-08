/**
 * @typedef {Object} LoginRequest
 * @property {string} email
 * @property {string} password
 */

/**
 * @typedef {Object} LoginResponse
 * @property {import("@/types/user").User} user
 * @property {string} token
 */

/**
 * @typedef {Object} RegisterRequest
 * @property {string} name
 * @property {string} email
 * @property {string} password
 * @property {import("@/types/user").UserRole} role
 * @property {string} [companyName]
 */

/**
 * @typedef {Object} RegisterResponse
 * @property {import("@/types/user").User} user
 * @property {string} token
 */

/**
 * @typedef {Object} ForgotPasswordRequest
 * @property {string} email
 */

/**
 * @typedef {Object} ForgotPasswordResponse
 * @property {string} message
 * @property {boolean} success
 */

// Placeholder to export something if needed by Next.js/bundler
export {};
