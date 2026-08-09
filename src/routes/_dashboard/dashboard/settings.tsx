import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Settings, User, Lock, Bell, Eye, EyeOff, Loader2, CheckCircle2, Camera } from "lucide-react";
import { updateProfileSchema, updatePasswordSchema } from "@/lib/validators";
import { useAuthStore } from "@/store/authStore";
import { updateProfile, changePassword } from "@/services/auth.service";
import { useUserDataStore } from "@/store/userDataStore";
import type { z } from "zod";

export const Route = createFileRoute("/_dashboard/dashboard/settings")({
  head: () => ({ meta: [{ title: "Settings — AI Nexus" }] }),
  component: SettingsPage,
});

type Tab = "profile" | "security" | "notifications";

// ─── Profile Tab ─────────────────────────────────────────────────────────────

function ProfileTab() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  type ProfileForm = z.infer<typeof updateProfileSchema>;
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileForm>({
    resolver: zodResolver(updateProfileSchema),
    defaultValues: { fullName: user?.fullName ?? "", username: user?.username ?? "" },
  });

  const onSubmit = async (values: ProfileForm) => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    const result = await updateProfile(user.id, values);
    setIsLoading(false);
    if (result.success && result.data) {
      updateUser(result.data);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(result.message ?? "Update failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* Avatar */}
      <div className="flex items-center gap-5">
        <div className="relative">
          <div className="grid size-20 place-items-center rounded-2xl bg-neon-gradient text-3xl font-bold text-primary-foreground">
            {user?.fullName?.charAt(0).toUpperCase()}
          </div>
          <button
            type="button"
            className="absolute -bottom-1 -right-1 grid size-7 place-items-center rounded-full border border-glass-border bg-card text-muted-foreground hover:text-foreground transition-colors"
          >
            <Camera className="size-3.5" />
          </button>
        </div>
        <div>
          <p className="font-medium">{user?.fullName}</p>
          <p className="text-sm text-muted-foreground">@{user?.username}</p>
          <p className="text-xs text-muted-foreground mt-0.5">{user?.email}</p>
        </div>
      </div>

      {error && <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-sm font-medium">Full Name</label>
          <input
            type="text"
            {...register("fullName")}
            className="glass w-full rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 transition-colors"
          />
          {errors.fullName && <p className="mt-1 text-xs text-destructive">{errors.fullName.message}</p>}
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium">Username</label>
          <input
            type="text"
            {...register("username")}
            className="glass w-full rounded-xl py-3 px-4 text-sm outline-none focus:border-primary/50 transition-colors"
          />
          {errors.username && <p className="mt-1 text-xs text-destructive">{errors.username.message}</p>}
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium">Email</label>
        <input
          type="email"
          value={user?.email ?? ""}
          disabled
          className="glass w-full rounded-xl py-3 px-4 text-sm opacity-60 cursor-not-allowed"
        />
        <p className="mt-1 text-xs text-muted-foreground">Email changes require re-verification.</p>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center gap-2 rounded-xl bg-neon-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] disabled:opacity-60"
      >
        {isLoading ? <Loader2 className="size-4 animate-spin" /> : success ? <CheckCircle2 className="size-4" /> : null}
        {success ? "Saved!" : isLoading ? "Saving…" : "Save Changes"}
      </button>
    </form>
  );
}

// ─── Security Tab ─────────────────────────────────────────────────────────────

function SecurityTab() {
  const user = useAuthStore((s) => s.user);
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  type PwdForm = z.infer<typeof updatePasswordSchema>;
  const { register, handleSubmit, reset, formState: { errors } } = useForm<PwdForm>({
    resolver: zodResolver(updatePasswordSchema),
  });

  const onSubmit = async (values: PwdForm) => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    const result = await changePassword(user.id, values.currentPassword, values.newPassword);
    setIsLoading(false);
    if (result.success) {
      setSuccess(true);
      reset();
      setTimeout(() => setSuccess(false), 3000);
    } else {
      setError(result.message ?? "Password change failed");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-md">
      <h3 className="font-semibold">Change Password</h3>

      {error && <div className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">{error}</div>}
      {success && <div className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">Password changed successfully!</div>}

      {[
        { id: "current", label: "Current Password", field: "currentPassword" as const, show: showCurrent, toggle: () => setShowCurrent((p) => !p) },
        { id: "new", label: "New Password", field: "newPassword" as const, show: showNew, toggle: () => setShowNew((p) => !p) },
        { id: "confirm", label: "Confirm New Password", field: "confirmPassword" as const, show: showConfirm, toggle: () => setShowConfirm((p) => !p) },
      ].map(({ id, label, field, show, toggle }) => (
        <div key={id}>
          <label className="mb-1.5 block text-sm font-medium">{label}</label>
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              {...register(field)}
              className="glass w-full rounded-xl py-3 pl-4 pr-12 text-sm outline-none focus:border-primary/50 transition-colors"
            />
            <button type="button" onClick={toggle} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {errors[field] && <p className="mt-1 text-xs text-destructive">{errors[field]?.message}</p>}
        </div>
      ))}

      <button
        type="submit"
        disabled={isLoading}
        className="flex items-center gap-2 rounded-xl bg-neon-gradient px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.02] disabled:opacity-60"
      >
        {isLoading && <Loader2 className="size-4 animate-spin" />}
        {success ? "Changed!" : isLoading ? "Changing…" : "Change Password"}
      </button>
    </form>
  );
}

// ─── Notifications Tab ────────────────────────────────────────────────────────

function NotificationsTab() {
  const user = useAuthStore((s) => s.user);
  const updateUser = useAuthStore((s) => s.updateUser);

  const settings = user?.settings?.notifications ?? { email: true, streak: true, achievements: true, weekly: true };

  const toggle = (key: keyof typeof settings) => {
    if (!user) return;
    updateUser({
      settings: {
        ...user.settings,
        notifications: { ...settings, [key]: !settings[key] },
      },
    });
  };

  const items = [
    { key: "email" as const, label: "Email Notifications", desc: "Receive updates via email" },
    { key: "streak" as const, label: "Streak Reminders", desc: "Get reminded to study to keep your streak" },
    { key: "achievements" as const, label: "Achievement Alerts", desc: "Be notified when you earn an achievement" },
    { key: "weekly" as const, label: "Weekly Report", desc: "Receive a weekly summary of your progress" },
  ];

  return (
    <div className="space-y-4 max-w-md">
      {items.map((item) => (
        <div key={item.key} className="glass rounded-2xl p-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium">{item.label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{item.desc}</p>
          </div>
          <button
            type="button"
            id={`notif-toggle-${item.key}`}
            onClick={() => toggle(item.key)}
            className={`relative h-6 w-11 rounded-full transition-colors ${settings[item.key] ? "bg-primary" : "bg-glass-border"}`}
          >
            <span className={`absolute top-0.5 size-5 rounded-full bg-white shadow-sm transition-transform ${settings[item.key] ? "translate-x-5" : "translate-x-0.5"}`} />
          </button>
        </div>
      ))}
    </div>
  );
}

// ─── Main Settings Page ───────────────────────────────────────────────────────

function SettingsPage() {
  const [tab, setTab] = useState<Tab>("profile");

  const TABS: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: "profile", label: "Profile", icon: <User className="size-4" /> },
    { id: "security", label: "Security", icon: <Lock className="size-4" /> },
    { id: "notifications", label: "Notifications", icon: <Bell className="size-4" /> },
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 py-8">
      <div className="mb-8 flex items-center gap-3">
        <div className="grid size-10 place-items-center rounded-xl bg-primary/15 border border-primary/30">
          <Settings className="size-5 text-primary" />
        </div>
        <div>
          <h1 className="font-display text-2xl font-semibold">Settings</h1>
          <p className="text-sm text-muted-foreground">Manage your account and preferences</p>
        </div>
      </div>

      {/* Tab bar */}
      <div className="flex gap-1 glass rounded-2xl p-1.5 mb-8 w-fit">
        {TABS.map((t) => (
          <button
            key={t.id}
            id={`settings-tab-${t.id}`}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm transition-all ${
              tab === t.id
                ? "bg-primary/20 border border-primary/30 text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.icon} {t.label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
        <div className="glass rounded-3xl p-8">
          {tab === "profile" && <ProfileTab />}
          {tab === "security" && <SecurityTab />}
          {tab === "notifications" && <NotificationsTab />}
        </div>
      </motion.div>
    </div>
  );
}
