import { USE_MOCK, API_BASE_URL } from "./config";
import { mockUsers } from "@/mocks/users";

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Authenticates a user with email and password.
 * @param {import("@/features/auth/types/auth").LoginRequest} data - The login credentials.
 * @returns {Promise<import("@/features/auth/types/auth").LoginResponse>} The authentication response with user data and token.
 */
export async function login(data) {
  if (USE_MOCK) {
    // Generate a random delay between 500ms and 800ms
    const artificialDelay = Math.floor(Math.random() * (800 - 500 + 1)) + 500;
    await delay(artificialDelay);

    const user = mockUsers.find(
      (u) => u.email.toLowerCase() === data.email.toLowerCase() && u.password === data.password
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    // Omit password from response
    const { password, ...userWithoutPassword } = user;

    return {
      token: `mock-jwt-token-${user.id}`,
      user: userWithoutPassword,
    };
  }

  // Real API implementation
  const response = await fetch(`${API_BASE_URL}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || "Failed to authenticate");
  }

  return await response.json();
}

/**
 * Registers a new user.
 * @param {import("@/features/auth/types/auth").RegisterRequest} data - The registration details.
 * @returns {Promise<import("@/features/auth/types/auth").RegisterResponse>} The authentication response with user data and token.
 */
export async function register(data) {
  // Signature only - implementation will be added later
  return /** @type {any} */ (null);
}

/**
 * Triggers the password reset flow.
 * @param {import("@/features/auth/types/auth").ForgotPasswordRequest} data - The forgot password request containing the user's email.
 * @returns {Promise<import("@/features/auth/types/auth").ForgotPasswordResponse>} The response message and status.
 */
export async function forgotPassword(data) {
  // Signature only - implementation will be added later
  return /** @type {any} */ (null);
}

/**
 * Logs out the current user by clearing session state.
 * @returns {Promise<void>}
 */
export async function logout() {
  // Signature only - implementation will be added later
}

/**
 * Retrieves the currently authenticated user's profile.
 * @returns {Promise<import("@/types/user").User | null>} The current user details, or null if unauthenticated.
 */
export async function getCurrentUser() {
  // Signature only - implementation will be added later
  return null;
}
