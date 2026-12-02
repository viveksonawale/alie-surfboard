import { AuthForm } from "@/features/auth/components/AuthForm";

export const metadata = {
  title: "Reset Password — Alie Surfboards",
  description: "Reset your Alie Surfboards account password.",
};

export default function ForgotPasswordPage() {
  return <AuthForm mode="forgot-password" />;
}
