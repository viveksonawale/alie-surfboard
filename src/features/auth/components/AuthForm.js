"use client";

import { useState } from "react";
import Link from "next/link";
import {
  RiArrowRightLine,
  RiEyeLine,
  RiEyeOffLine,
  RiLockLine,
  RiMailLine,
  RiUser3Line,
} from "@remixicon/react";
import { Checkbox } from "@/components/base/checkbox/checkbox";
import {
  Input,
  InputBase,
  TextField,
} from "@/components/base/input/input";
import { Label } from "@/components/base/input/label";
import { SurfButton } from "@/components/ui/SurfButton";
import { AuthVisualPanel } from "@/features/auth/components/AuthVisualPanel";
import {
  loginWithEmail,
  registerAccount,
  requestPasswordReset,
} from "@/features/auth/services/authService";

const AUTH_COPY = {
  login: {
    eyebrow: "Member Account",
    title: "Welcome Back",
    subtitle:
      "Sign in with your email and password to track your surfboard builds, orders, and saved addresses.",
    cta: "Sign In",
  },
  signup: {
    eyebrow: "Join The Quiver",
    title: "Create Account",
    subtitle:
      "Set up your Alie Surfboards account for faster checkout and live shaping-to-delivery order tracking.",
    cta: "Create Account",
  },
  "forgot-password": {
    eyebrow: "Account Recovery",
    title: "Reset Password",
    subtitle:
      "Enter the email associated with your Alie account and we will send password reset instructions.",
    cta: "Send Reset Link",
  },
};

/**
 * Split-screen authentication form pairing BoardUI React Aria inputs
 * on the left with the Alie Surfboards ocean-blue visual panel on the right.
 */
export function AuthForm({ mode = "login" }) {
  const copy = AUTH_COPY[mode] ?? AUTH_COPY.login;

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setErrorMessage(null);
    setStatusMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (mode !== "forgot-password" && password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    if (mode === "signup" && !fullName.trim()) {
      setErrorMessage("Please enter your full name.");
      return;
    }

    setIsSubmitting(true);
    try {
      let result;
      if (mode === "signup") {
        result = await registerAccount({
          fullName: fullName.trim(),
          email: trimmedEmail,
          password,
        });
      } else if (mode === "forgot-password") {
        result = await requestPasswordReset({ email: trimmedEmail });
      } else {
        result = await loginWithEmail({
          email: trimmedEmail,
          password,
          rememberMe,
        });
      }

      setStatusMessage(result?.message ?? "Success.");
    } catch {
      setErrorMessage("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      aria-label={copy.title}
      className="relative w-full bg-background-full"
    >
      <div className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
        {/* Left Side: Split-Screen Auth Form */}
        <div className="flex flex-col justify-center bg-background-primary-default px-5 pt-28 pb-14 sm:px-10 lg:px-16 xl:px-24">
          <div className="mx-auto w-full max-w-md">
            {/* Eyebrow & Bold Fjalla One Heading */}
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-surf-teal-500" />
              <span className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-surf-teal-600">
                {copy.eyebrow}
              </span>
            </div>

            <h1 className="mt-2 font-display text-4xl sm:text-5xl tracking-[0.04em] uppercase text-ocean-950">
              {copy.title}
            </h1>

            <p className="mt-2.5 font-sans text-sm sm:text-base text-text-secondary leading-relaxed">
              {copy.subtitle}
            </p>

            {/* Quick Mode Switcher */}
            {mode !== "forgot-password" ? (
              <div className="mt-6 grid grid-cols-2 rounded-xl border border-ocean-950/10 bg-slate-50 p-1">
                <Link
                  href="/login"
                  className={
                    mode === "login"
                      ? "rounded-lg bg-ocean-950 py-2 text-center font-display text-xs tracking-[0.12em] uppercase text-white shadow-sm"
                      : "rounded-lg py-2 text-center font-display text-xs tracking-[0.12em] uppercase text-ocean-950/70 hover:text-ocean-950 transition-colors"
                  }
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className={
                    mode === "signup"
                      ? "rounded-lg bg-ocean-950 py-2 text-center font-display text-xs tracking-[0.12em] uppercase text-white shadow-sm"
                      : "rounded-lg py-2 text-center font-display text-xs tracking-[0.12em] uppercase text-ocean-950/70 hover:text-ocean-950 transition-colors"
                  }
                >
                  Create Account
                </Link>
              </div>
            ) : null}

            {/* Form Fields */}
            <form onSubmit={handleSubmit} noValidate className="mt-7 flex flex-col gap-5">
              {mode === "signup" ? (
                <Input
                  label="Full Name"
                  name="fullName"
                  type="text"
                  autoComplete="name"
                  placeholder="Arjun Nair"
                  value={fullName}
                  onChange={setFullName}
                  leadingIcon={RiUser3Line}
                  isRequired
                  fieldClassName="bg-slate-50 border border-ocean-950/12 rounded-xl p-2.5"
                />
              ) : null}

              <Input
                label="Email Address"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={email}
                onChange={setEmail}
                leadingIcon={RiMailLine}
                isRequired
                fieldClassName="bg-slate-50 border border-ocean-950/12 rounded-xl p-2.5"
              />

              {mode !== "forgot-password" ? (
                <TextField
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={setPassword}
                  isRequired
                  fieldClassName="bg-slate-50 border border-ocean-950/12 rounded-xl p-2.5"
                >
                  {({ isRequired, isInvalid }) => (
                    <>
                      <div className="flex w-full items-center justify-between gap-2">
                        <Label isRequired={isRequired} isInvalid={isInvalid}>
                          Password
                        </Label>
                        {mode === "login" ? (
                          <Link
                            href="/forgot-password"
                            className="font-sans text-xs font-semibold text-ocean-700 hover:text-surf-teal-600 transition-colors"
                          >
                            Forgot password?
                          </Link>
                        ) : null}
                      </div>
                      <InputBase
                        autoComplete={
                          mode === "login" ? "current-password" : "new-password"
                        }
                        placeholder="Enter your password"
                        leadingIcon={RiLockLine}
                        trailingAddon={
                          <button
                            type="button"
                            onClick={() => setShowPassword((prev) => !prev)}
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="inline-flex h-7 w-7 items-center justify-center rounded-lg text-text-secondary hover:bg-ocean-950/5 hover:text-ocean-950 transition-colors cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-surf-teal-400"
                          >
                            {showPassword ? (
                              <RiEyeOffLine size={17} aria-hidden="true" />
                            ) : (
                              <RiEyeLine size={17} aria-hidden="true" />
                            )}
                          </button>
                        }
                      />
                    </>
                  )}
                </TextField>
              ) : null}

              {mode === "login" ? (
                <div className="flex items-center justify-between pt-0.5">
                  <Checkbox
                    size="sm"
                    isSelected={rememberMe}
                    onChange={setRememberMe}
                  >
                    Keep me signed in on this device
                  </Checkbox>
                </div>
              ) : null}

              {errorMessage ? (
                <p
                  role="alert"
                  className="rounded-xl border border-border-error-default bg-background-tertiary-error px-3.5 py-2.5 font-sans text-sm text-text-error-primary"
                >
                  {errorMessage}
                </p>
              ) : null}

              {statusMessage ? (
                <p
                  role="status"
                  className="rounded-xl border border-surf-teal-500/40 bg-surf-teal-400/10 px-3.5 py-2.5 font-sans text-sm text-ocean-950"
                >
                  {statusMessage}
                </p>
              ) : null}

              {/* Primary CTA */}
              <SurfButton
                type="submit"
                variant="primary"
                size="lg"
                disabled={isSubmitting}
                trailingIcon={RiArrowRightLine}
                className="mt-1 w-full rounded-xl"
              >
                {isSubmitting ? "Please wait..." : copy.cta}
              </SurfButton>
            </form>

            {/* Footer Switch Link */}
            <p className="mt-7 text-center font-sans text-sm text-text-secondary">
              {mode === "login" ? (
                <>
                  New to Alie Surfboards?{" "}
                  <Link
                    href="/signup"
                    className="font-semibold text-ocean-700 hover:text-surf-teal-600 transition-colors"
                  >
                    Create an account
                  </Link>
                </>
              ) : (
                <>
                  Remembered your password?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-ocean-700 hover:text-surf-teal-600 transition-colors"
                  >
                    Back to Sign In
                  </Link>
                </>
              )}
            </p>
          </div>
        </div>

        {/* Right Side: Branded Deep-Ocean Visual Panel */}
        <AuthVisualPanel />
      </div>
    </section>
  );
}
