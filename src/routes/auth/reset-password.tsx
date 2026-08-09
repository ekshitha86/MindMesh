import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Lock, Eye, EyeOff, CheckCircle2 } from "lucide-react";
import { resetPasswordSchema, type ResetPasswordFormValues } from "@/lib/validators";
import { resetPassword } from "@/services/auth.service";

type SearchParams = { userId: string; code?: string };

export const Route = createFileRoute("/auth/reset-password")({
  validateSearch: (search: Record<string, unknown>): SearchParams => ({
    userId: (search["userId"] as string) ?? "",
    ...(search["code"] ? { code: search["code"] as string } : {}),
  }),
  head: () => ({ meta: [{ title: "Reset Password — AI Nexus" }] }),
  component: ResetPasswordPage,
});

function ResetPasswordPage() {
  const { userId, code: initialCode } = Route.useSearch();
  const navigate = useNavigate();
  const [showPwd, setShowPwd] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { code: initialCode ?? "" },
  });

  const onSubmit = async (values: ResetPasswordFormValues) => {
    if (!userId) { setServerError("Invalid reset link."); return; }
    setIsLoading(true);
    setServerError(null);
    const result = await resetPassword({ userId, code: values.code, newPassword: values.newPassword });
    setIsLoading(false);
    if (result.success) {
      setSuccess(true);
      setTimeout(() => navigate({ to: "/auth/login" }), 2000);
    } else {
      setServerError(result.message ?? "Reset failed");
    }
  };

  if (success) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="glass rounded-3xl p-10 text-center max-w-sm w-full">
          <CheckCircle2 className="mx-auto size-12 text-green-400" />
          <h2 className="mt-4 font-display text-xl font-semibold">Password reset!</h2>
          <p className="mt-2 text-sm text-muted-foreground">Redirecting you to sign in…</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 size-[36rem] rounded-full bg-[oklch(0.7_0.19_265/12%)] blur-[100px] animate-pulse-glow" />
        <div className="grid-noise absolute inset-0 opacity-20" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-md"
      >
        <div className="mb-8 flex flex-col items-center gap-3">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="grid size-10 place-items-center rounded-xl bg-neon-gradient text-base font-bold text-primary-foreground">N</span>
            <span className="font-display text-xl font-semibold tracking-tight">AI <span className="text-gradient">Nexus</span></span>
          </Link>
        </div>

        <div className="glass rounded-3xl p-8">
          <h1 className="font-display text-2xl font-semibold">Create new password</h1>
          <p className="mt-1 text-sm text-muted-foreground">Enter the 6-digit code and your new password.</p>

          {serverError && (
            <div className="mt-5 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{serverError}</div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label htmlFor="reset-code" className="mb-1.5 block text-sm font-medium">Reset Code</label>
              <input
                id="reset-code"
                type="text"
                inputMode="numeric"
                maxLength={6}
                placeholder="000000"
                {...register("code")}
                className="glass w-full rounded-xl py-3 text-center font-mono text-xl tracking-[0.4em] outline-none placeholder:text-muted-foreground focus:border-primary/50"
              />
              {errors.code && <p className="mt-1.5 text-xs text-destructive">{errors.code.message}</p>}
            </div>

            <div>
              <label htmlFor="reset-pwd" className="mb-1.5 block text-sm font-medium">New Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reset-pwd"
                  type={showPwd ? "text" : "password"}
                  placeholder="Create a strong password"
                  {...register("newPassword")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-12 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50"
                />
                <button type="button" onClick={() => setShowPwd((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showPwd ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.newPassword && <p className="mt-1.5 text-xs text-destructive">{errors.newPassword.message}</p>}
            </div>

            <div>
              <label htmlFor="reset-confirm" className="mb-1.5 block text-sm font-medium">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="reset-confirm"
                  type={showConfirm ? "text" : "password"}
                  placeholder="Repeat your password"
                  {...register("confirmPassword")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-12 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50"
                />
                <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                  {showConfirm ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {errors.confirmPassword && <p className="mt-1.5 text-xs text-destructive">{errors.confirmPassword.message}</p>}
            </div>

            <button
              type="submit"
              id="reset-submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2"><Loader2 className="size-4 animate-spin" />Resetting…</span>
              ) : "Reset password"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
