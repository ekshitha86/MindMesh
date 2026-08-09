import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";

import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, Lock, Mail, Zap } from "lucide-react";
import { loginSchema, type LoginFormValues } from "@/lib/validators";
import { login } from "@/services/auth.service";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";

export const Route = createFileRoute("/auth/login")({
  head: () => ({
    meta: [
      { title: "Login — AI Nexus" },
      { name: "description", content: "Sign in to your AI Nexus account and continue your learning journey." },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);
  const clearAuth = useAuthStore((s) => s.clearAuth);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const initForUser = useUserDataStore((s) => s.initForUser);
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // If already authenticated, go straight to dashboard
  useEffect(() => {
    if (isAuthenticated) {
      navigate({ to: "/dashboard", replace: true });
    }
  }, [isAuthenticated, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { rememberMe: false },
  });

  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    setServerError(null);
    try {
      const result = await login({ ...values, rememberMe: values.rememberMe ?? false });
      if (result.success && result.data) {
        const { user, token, refreshToken } = result.data;
        setUser(user, token, refreshToken);
        initForUser(user.id);
        navigate({ to: "/dashboard", replace: true });
      } else {
        setServerError(result.message ?? "Invalid email or password");
        // Handle unverified email — redirect to verify
        if (result.error === "EMAIL_NOT_VERIFIED") {
          const userId = (result.data as any)?.userId;
          if (userId) {
            setTimeout(() => navigate({ to: "/auth/verify-email", search: { userId } }), 1500);
          }
        }
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Clear any stale session and stay on login page
  const handleClearSession = () => {
    clearAuth();
    localStorage.removeItem("nexus-auth");
    window.location.reload();
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      {/* Animated background orbs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-40 size-[40rem] rounded-full bg-[oklch(0.7_0.19_265/15%)] blur-[100px] animate-pulse-glow" />
        <div className="absolute -bottom-40 -right-40 size-[40rem] rounded-full bg-[oklch(0.68_0.2_310/12%)] blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
        <div className="grid-noise absolute inset-0 opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="mb-8 flex flex-col items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-neon-gradient text-base font-bold text-primary-foreground shadow-[0_0_32px_-8px_oklch(0.7_0.19_265)]">
              N
            </span>
            <span className="font-display text-xl font-semibold tracking-tight">
              AI <span className="text-gradient">Nexus</span>
            </span>
          </Link>
          <p className="text-sm text-muted-foreground">Sign in to continue your AI journey</p>
        </div>

        {/* Card */}
        <div className="glass rounded-3xl p-8">
          <h1 className="font-display text-2xl font-semibold">Welcome back</h1>
          <p className="mt-1 text-sm text-muted-foreground">Enter your credentials to sign in</p>

          {serverError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {serverError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            {/* Email */}
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-sm font-medium">
                Email address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label htmlFor="login-password" className="text-sm font-medium">
                  Password
                </label>
                <Link
                  to="/auth/forgot-password"
                  className="text-xs text-primary hover:text-primary/80 transition-colors"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="••••••••"
                  {...register("password")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-12 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-xs text-destructive">{errors.password.message}</p>
              )}
            </div>

            {/* Remember me */}
            <label className="flex cursor-pointer items-center gap-2.5">
              <input
                type="checkbox"
                {...register("rememberMe")}
                className="size-4 rounded border border-glass-border accent-primary"
              />
              <span className="text-sm text-muted-foreground">Remember me for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              id="login-submit"
              disabled={isLoading}
              className="relative w-full rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground shadow-[0_8px_32px_-12px_oklch(0.7_0.19_265)] transition-all hover:scale-[1.02] hover:shadow-[0_12px_40px_-12px_oklch(0.7_0.19_265)] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Signing in…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Zap className="size-4" />
                  Sign in
                </span>
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-glass-border" />
            <span className="text-xs text-muted-foreground">or</span>
            <div className="h-px flex-1 bg-glass-border" />
          </div>

          {/* Google (placeholder) */}
          <button
            type="button"
            id="login-google"
            disabled
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-glass-border bg-glass py-3 text-sm text-muted-foreground cursor-not-allowed opacity-60"
          >
            <svg className="size-4" viewBox="0 0 24 24" aria-hidden="true">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Continue with Google (coming soon)
          </button>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link to="/auth/register" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Create one
            </Link>
          </p>
          <p className="mt-3 text-center text-xs text-muted-foreground/60">
            Session stuck?{" "}
            <button onClick={handleClearSession} className="underline hover:text-muted-foreground transition-colors">
              Clear &amp; reset
            </button>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
