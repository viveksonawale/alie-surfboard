import { AuthForm } from "@/features/auth/components/AuthForm";

export const metadata = {
  title: "Create Account — Alie Surfboards",
  description:
    "Create your Alie Surfboards account for faster checkout and live order tracking.",
};

export default function SignupPage() {
  return <AuthForm mode="signup" />;
}
