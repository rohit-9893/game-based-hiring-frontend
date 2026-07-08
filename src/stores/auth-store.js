import { create } from "zustand";

/**
 * @typedef {Object} AuthState
 * @property {import("@/types/user").User | null} user
 * @property {string | null} accessToken
 * @property {boolean} isAuthenticated
 * @property {boolean} isLoading
 * @property {function(any): void} login
 * @property {function(): void} logout
 * @property {function(import("@/types/user").User | null): void} setUser
 * @property {function(boolean): void} setLoading
 */

/**
 * Zustand store for authentication state management.
 * Logic will be implemented in subsequent steps.
 * 
 * @type {import("zustand").UseBoundStore<import("zustand").StoreApi<AuthState>>}
 */
export const useAuthStore = create((set) => ({
  // Initial State
  user: null,
  accessToken: null,
  isAuthenticated: false,
  isLoading: false,

  // Actions (Signatures only)
  login: (data) => {
    // Logic will be added later
  },
  logout: () => {
    // Logic will be added later
  },
  setUser: (user) => {
    // Logic will be added later
  },
  setLoading: (isLoading) => {
    // Logic will be added later
  },
}));

export default useAuthStore;
