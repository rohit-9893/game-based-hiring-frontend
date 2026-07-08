import { AuthLayout } from "@/components/layouts/auth-layout";
import { LoginForm } from "@/features/auth/components/login-form";

export const metadata = {
  title: "Login | Game-Based Hiring Assessment",
  description: "Sign in to access your assessment dashboard.",
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <div className="flex flex-col space-y-2 text-center lg:text-left">
        <h1 className="text-3xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
          Welcome Back
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and password to access your dashboard.
        </p>
      </div>
      <LoginForm />
    </AuthLayout>
  );
}
