import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Loader2, MailCheck, RefreshCw, CheckCircle2 } from "lucide-react";
import { verifyEmailSchema, type VerifyEmailFormValues } from "@/lib/validators";
import { verifyEmail, resendVerificationCode } from "@/services/auth.service";
import { useAuthStore } from "@/store/authStore";
import { useUserDataStore } from "@/store/userDataStore";

type SearchParams = { userId: string; code?: string; email?: string };

export const Route = createFileRoute("/auth/verify-email")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    userId: (search["userId"] as string) ?? "",
    ...(search["code"] ? { code: search["code"] as string } : {}),
    ...(search["email"] ? { email: search["email"] as string } : {}),
  }),
  head: () => ({
    meta: [{ title: "Verify Email — AI Nexus" }],
  }),
  component: VerifyEmailPage,
});

function VerifyEmailPage() {
  const { userId, code: initialCode, email } = Route.useSearch();
  const navigate = useNavigate();
  const setUser = useAuthStore((s) => s.setUser);
  const initForUser = useUserDataStore((s) => s.initForUser);

  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [displayCode, setDisplayCode] = useState(initialCode ?? null);

  const { register, handleSubmit, formState: { errors }, setValue } = useForm<VerifyEmailFormValues>({
    resolver: zodResolver(verifyEmailSchema),
    defaultValues: { code: initialCode ?? "" },
  });

  // Auto-fill code if provided
  useEffect(() => {
    if (initialCode) setValue("code", initialCode);
  }, [initialCode, setValue]);

  const onSubmit = async (values: VerifyEmailFormValues) => {
    if (!userId) { setServerError("Missing user ID. Please register again."); return; }
    setIsLoading(true);
    setServerError(null);
    try {
      const result = await verifyEmail({ userId, code: values.code });
      if (result.success && result.data) {
        const { user, token, refreshToken } = result.data;
        setUser(user, token, refreshToken);
        initForUser(user.id);
        navigate({ to: "/dashboard" });
      } else {
        setServerError(result.message ?? "Verification failed. Check your code and try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (!userId) return;
    setResendLoading(true);
    setResendSuccess(false);
    const result = await resendVerificationCode(userId);
    setResendLoading(false);
    if (result.success && result.data) {
      setDisplayCode(result.data.verificationCode);
      setValue("code", result.data.verificationCode);
      setResendSuccess(true);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 size-[36rem] rounded-full bg-[oklch(0.7_0.19_265/12%)] blur-[100px] animate-pulse-glow" />
        <div className="grid-noise absolute inset-0 opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-neon-gradient text-base font-bold text-primary-foreground">N</span>
            <span className="font-display text-xl font-semibold tracking-tight">AI <span className="text-gradient">Nexus</span></span>
          </Link>
        </div>

        <div className="glass rounded-3xl p-8 text-center">
          <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-primary/15 border border-primary/30">
            <MailCheck className="size-7 text-primary" />
          </div>

          <h1 className="font-display text-2xl font-semibold">Check your inbox</h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            We sent a 6-digit verification code{email ? ` to ${email}` : ""}.
            Enter it below to activate your account.
          </p>

          {/* Show code for demo */}
          {displayCode && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3"
            >
              <p className="text-xs text-muted-foreground">Your verification code (demo mode):</p>
              <p className="mt-1 font-mono text-2xl font-bold text-gradient tracking-[0.3em]">{displayCode}</p>
            </motion.div>
          )}

          {serverError && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive"
            >
              {serverError}
            </motion.div>
          )}

          {resendSuccess && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400"
            >
              <CheckCircle2 className="size-4" />
              New code generated above
            </motion.div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5 text-left">
            <div>
              <label htmlFor="verify-code" className="mb-1.5 block text-sm font-medium">Verification Code</label>
              <input
                id="verify-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                {...register("code")}
                className="glass w-full rounded-xl py-3.5 text-center font-mono text-2xl tracking-[0.5em] outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
              />
              {errors.code && <p className="mt-1.5 text-xs text-destructive">{errors.code.message}</p>}
            </div>

            <button
              type="submit"
              id="verify-submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground shadow-[0_8px_32px_-12px_oklch(0.7_0.19_265)] transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2"><Loader2 className="size-4 animate-spin" />Verifying…</span>
              ) : "Verify Email"}
            </button>
          </form>

          <div className="mt-5 flex items-center justify-center gap-2">
            <p className="text-sm text-muted-foreground">Didn't get the code?</p>
            <button
              type="button"
              onClick={handleResend}
              disabled={resendLoading}
              className="flex items-center gap-1.5 text-sm text-primary hover:text-primary/80 transition-colors disabled:opacity-60"
            >
              {resendLoading ? <Loader2 className="size-3.5 animate-spin" /> : <RefreshCw className="size-3.5" />}
              Resend
            </button>
          </div>

          <p className="mt-4 text-center text-sm text-muted-foreground">
            <Link to="/auth/login" className="text-primary hover:text-primary/80">Back to sign in</Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
