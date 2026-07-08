/**
 * @typedef {"SUPER_ADMIN" | "COMPANY_ADMIN" | "HR" | "CANDIDATE"} UserRole
 */

/**
 * @typedef {Object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 * @property {UserRole} role
 * @property {string} [companyId]
 * @property {string} [avatar]
 */

export const USER_ROLES = {
  SUPER_ADMIN: "SUPER_ADMIN",
  COMPANY_ADMIN: "COMPANY_ADMIN",
  HR: "HR",
  CANDIDATE: "CANDIDATE",
};
