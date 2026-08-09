import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Loader2, User, AtSign, Mail, Lock, CheckCircle2, XCircle, Zap } from "lucide-react";
import { registerSchema, type RegisterFormValues, validateUsername, getPasswordStrength } from "@/lib/validators";
import { register, checkUsernameAvailable } from "@/services/auth.service";
import { useDebounce } from "@/hooks/useDebounce";

export const Route = createFileRoute("/auth/register")({
  head: () => ({
    meta: [
      { title: "Create Account — AI Nexus" },
      { name: "description", content: "Join AI Nexus and start your AI learning journey today." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [usernameAvailable, setUsernameAvailable] = useState<boolean | null>(null);
  const [checkingUsername, setCheckingUsername] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState<ReturnType<typeof getPasswordStrength> | null>(null);

  const {
    register: reg,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { acceptedTerms: false },
  });

  const watchedUsername = watch("username", "");
  const watchedPassword = watch("password", "");
  const debouncedUsername = useDebounce(watchedUsername, 500);

  useEffect(() => {
    if (watchedPassword) {
      setPasswordStrength(getPasswordStrength(watchedPassword));
    } else {
      setPasswordStrength(null);
    }
  }, [watchedPassword]);

  const checkUsername = useCallback(async (uname: string) => {
    const error = validateUsername(uname);
    if (error || !uname) { setUsernameAvailable(null); return; }
    setCheckingUsername(true);
    const available = await checkUsernameAvailable(uname);
    setUsernameAvailable(available);
    setCheckingUsername(false);
  }, []);

  useEffect(() => {
    checkUsername(debouncedUsername);
  }, [debouncedUsername, checkUsername]);

  const onSubmit = async (values: RegisterFormValues) => {
    setIsLoading(true);
    setServerError(null);
    try {
      const result = await register(values);
      if (result.success && result.data) {
        navigate({
          to: "/auth/verify-email",
          search: {
            userId: result.data.userId,
            code: result.data.verificationCode,
            email: values.email,
          },
        });
      } else {
        setServerError(result.message ?? "Registration failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -right-40 size-[40rem] rounded-full bg-[oklch(0.68_0.2_310/12%)] blur-[100px] animate-pulse-glow" />
        <div className="absolute -bottom-40 -left-40 size-[40rem] rounded-full bg-[oklch(0.7_0.19_265/15%)] blur-[100px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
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
          <p className="text-sm text-muted-foreground">Create your account and start learning</p>
        </div>

        <div className="glass rounded-3xl p-8">
          <h1 className="font-display text-2xl font-semibold">Join AI Nexus</h1>
          <p className="mt-1 text-sm text-muted-foreground">Free forever. No credit card required.</p>

          {serverError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {serverError}
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
            {/* Full Name */}
            <div>
              <label htmlFor="reg-fullname" className="mb-1.5 block text-sm font-medium">Full Name</label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reg-fullname"
                  type="text"
                  autoComplete="name"
                  placeholder="John Doe"
                  {...reg("fullName")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
              </div>
              {errors.fullName && <p className="mt-1.5 text-xs text-destructive">{errors.fullName.message}</p>}
            </div>

            {/* Username */}
            <div>
              <label htmlFor="reg-username" className="mb-1.5 block text-sm font-medium">Username</label>
              <div className="relative">
                <AtSign className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reg-username"
                  type="text"
                  autoComplete="username"
                  placeholder="dark_ai"
                  {...reg("username")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-10 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
                <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                  {checkingUsername && <Loader2 className="size-4 animate-spin text-muted-foreground" />}
                  {!checkingUsername && usernameAvailable === true && <CheckCircle2 className="size-4 text-green-400" />}
                  {!checkingUsername && usernameAvailable === false && <XCircle className="size-4 text-destructive" />}
                </div>
              </div>
              {errors.username && <p className="mt-1.5 text-xs text-destructive">{errors.username.message}</p>}
              {!errors.username && usernameAvailable === true && (
                <p className="mt-1.5 text-xs text-green-400">✓ Username is available</p>
              )}
              {!errors.username && usernameAvailable === false && (
                <p className="mt-1.5 text-xs text-destructive">✗ Username is already taken</p>
              )}
              <p className="mt-1 text-[10px] text-muted-foreground">Lowercase letters, numbers, underscores only • 5–20 characters</p>
            </div>

            {/* Email */}
            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-sm font-medium">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reg-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  {...reg("email")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
              </div>
              {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label htmlFor="reg-password" className="mb-1.5 block text-sm font-medium">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reg-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Create a strong password"
                  {...reg("password")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-12 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
                <button type="button" onClick={() => setShowPassword((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {passwordStrength && (
                <div className="mt-2 space-y-1">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className="h-1 flex-1 rounded-full transition-all duration-300"
                        style={{ backgroundColor: i <= passwordStrength.score ? passwordStrength.color : "oklch(0.99 0 0 / 12%)" }}
                      />
                    ))}
                  </div>
                  <p className="text-[10px]" style={{ color: passwordStrength.color }}>
                    {passwordStrength.label} password
                  </p>
                </div>
              )}
              {errors.password && <p className="mt-1.5 text-xs text-destructive">{errors.password.message}</p>}
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="reg-confirm" className="mb-1.5 block text-sm font-medium">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reg-confirm"
                  type={showConfirm ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Repeat your password"
                  {...reg("confirmPassword")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-12 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
                <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-xs text-destructive">{errors.confirmPassword.message}</p>}
            </div>

            {/* Terms */}
            <label className="flex cursor-pointer items-start gap-2.5">
              <input
                type="checkbox"
                {...reg("acceptedTerms")}
                className="mt-0.5 size-4 rounded border border-glass-border accent-primary"
              />
              <span className="text-xs text-muted-foreground leading-relaxed">
                I agree to the{" "}
                <span className="text-primary cursor-pointer">Terms of Service</span>
                {" "}and{" "}
                <span className="text-primary cursor-pointer">Privacy Policy</span>
              </span>
            </label>
            {errors.acceptedTerms && <p className="text-xs text-destructive">{errors.acceptedTerms.message}</p>}

            {/* Submit */}
            <button
              type="submit"
              id="register-submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground shadow-[0_8px_32px_-12px_oklch(0.7_0.19_265)] transition-all hover:scale-[1.02] hover:shadow-[0_12px_40px_-12px_oklch(0.7_0.19_265)] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Creating account…
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  <Zap className="size-4" />
                  Create account
                </span>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/auth/login" className="font-medium text-primary hover:text-primary/80 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
