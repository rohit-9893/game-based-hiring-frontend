import { useMutation } from "@tanstack/react-query";
import { login } from "@/lib/api/auth";
import { useAuthStore } from "@/stores/auth-store";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

/**
 * Custom hook to handle login authentication flow using TanStack Query.
 * Maps form submission to the login API call, updates the global auth store,
 * shows status notifications, and redirects the user to the dashboard.
 * 
 * @returns {import("@tanstack/react-query").UseMutationResult<import("@/features/auth/types/auth").LoginResponse, Error, import("@/features/auth/types/auth").LoginRequest>}
 */
export function useLogin() {
  const router = useRouter();

  return useMutation({
    mutationFn: async (credentials) => {
      return await login(credentials);
    },
    onSuccess: (data) => {
      if (!data) {
        throw new Error("Invalid response from login API");
      }

      // 1. Update the global auth store
      useAuthStore.setState({
        user: data.user,
        accessToken: data.token,
        isAuthenticated: true,
      });

      // 2. Notify the user
      toast.success(`Welcome back, ${data.user.name}!`);

      // 3. Redirect to dashboard
      router.push("/dashboard");
    },
    onError: (error) => {
      toast.error(error.message || "Invalid credentials. Please try again.");
    },
  });
}

export default useLogin;
