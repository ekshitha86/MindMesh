import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { motion } from "framer-motion";
import { Loader2, Mail, ArrowLeft, Send } from "lucide-react";
import { forgotPasswordSchema, type ForgotPasswordFormValues } from "@/lib/validators";
import { forgotPassword } from "@/services/auth.service";

export const Route = createFileRoute("/auth/forgot-password")({
  head: () => ({ meta: [{ title: "Forgot Password — AI Nexus" }] }),
  component: ForgotPasswordPage,
});

function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ userId?: string; resetCode?: string; message?: string } | null>(null);

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordFormValues>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (values: ForgotPasswordFormValues) => {
    setIsLoading(true);
    const res = await forgotPassword(values);
    setIsLoading(false);
    const r: { userId?: string; resetCode?: string; message?: string } = {};
    if (res.data?.userId) r.userId = res.data.userId;
    if (res.data?.resetCode) r.resetCode = res.data.resetCode;
    if (res.message) r.message = res.message;
    setResult(r);
  };

  if (result) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-4 overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 size-[36rem] rounded-full bg-[oklch(0.7_0.19_265/12%)] blur-[100px] animate-pulse-glow" />
          <div className="grid-noise absolute inset-0 opacity-20" />
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-md"
        >
          <div className="glass rounded-3xl p-8 text-center">
            <div className="mx-auto mb-6 grid size-16 place-items-center rounded-2xl bg-primary/15 border border-primary/30">
              <Send className="size-7 text-primary" />
            </div>
            <h1 className="font-display text-2xl font-semibold">Check your email</h1>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{result.message}</p>

            {result.resetCode && (
              <div className="mt-5 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3">
                <p className="text-xs text-muted-foreground">Your reset code (demo mode):</p>
                <p className="mt-1 font-mono text-2xl font-bold text-gradient tracking-[0.3em]">{result.resetCode}</p>
              </div>
            )}

            {result.userId && result.resetCode && (
              <button
                onClick={() => navigate({ to: "/auth/reset-password", search: { userId: result.userId!, code: result.resetCode! } })}
                className="mt-6 w-full rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02]"
              >
                Continue to Reset Password
              </button>
            )}
            <Link to="/auth/login" className="mt-4 flex items-center justify-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
              <ArrowLeft className="size-3.5" /> Back to sign in
            </Link>
          </div>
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
          <Link to="/auth/login" className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="size-3.5" /> Back to sign in
          </Link>
          <h1 className="font-display text-2xl font-semibold">Forgot password?</h1>
          <p className="mt-1 text-sm text-muted-foreground">No worries. Enter your email and we'll send you a reset code.</p>

          <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
            <div>
              <label htmlFor="forgot-email" className="mb-1.5 block text-sm font-medium">Email address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="forgot-email"
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="glass w-full rounded-xl py-3 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary/50 transition-colors"
                />
              </div>
              {errors.email && <p className="mt-1.5 text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <button
              type="submit"
              id="forgot-submit"
              disabled={isLoading}
              className="w-full rounded-xl bg-neon-gradient py-3 text-sm font-medium text-primary-foreground shadow-[0_8px_32px_-12px_oklch(0.7_0.19_265)] transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <span className="flex items-center justify-center gap-2"><Loader2 className="size-4 animate-spin" />Sending…</span>
              ) : "Send reset code"}
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
