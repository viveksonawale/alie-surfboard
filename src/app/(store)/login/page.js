import { AuthForm } from "@/features/auth/components/AuthForm";

export const metadata = {
  title: "Sign In — Alie Surfboards",
  description:
    "Sign in to your Alie Surfboards account to track orders and manage your quiver.",
};

export default function LoginPage() {
  return <AuthForm mode="login" />;
}
