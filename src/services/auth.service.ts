// ─── User Registry ────────────────────────────────────────────────────────────
// Simulates a database of users using localStorage.
// Replace the USERS_KEY storage calls with real API calls when backend is ready.

import type {
  User,
  LoginPayload,
  RegisterPayload,
  AuthResult,
  VerifyEmailPayload,
  ForgotPasswordPayload,
  ResetPasswordPayload,
} from "@/types/auth";
import {
  hashPassword,
  verifyPassword,
  generateCode,
  generateId,
  createToken,
} from "@/lib/auth-utils";

const USERS_KEY = "nexus-users-db";
const TOKEN_TTL = 7 * 24 * 60 * 60 * 1000; // 7 days
const REFRESH_TTL = 30 * 24 * 60 * 60 * 1000; // 30 days
const CODE_TTL = 10 * 60 * 1000; // 10 minutes

// ─── DB helpers ───────────────────────────────────────────────────────────────

function loadUsers(): User[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveUsers(users: User[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function findByEmail(email: string): User | null {
  return loadUsers().find((u) => u.email.toLowerCase() === email.toLowerCase()) ?? null;
}

function findByUsername(username: string): User | null {
  return loadUsers().find((u) => u.username === username) ?? null;
}

function findById(id: string): User | null {
  return loadUsers().find((u) => u.id === id) ?? null;
}

function updateUser(id: string, patch: Partial<User>): void {
  const users = loadUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx !== -1) {
    users[idx] = { ...users[idx]!, ...patch, updatedAt: Date.now() } as User;
    saveUsers(users);
  }
}


// ─── Auth service ─────────────────────────────────────────────────────────────

export async function register(
  payload: RegisterPayload
): Promise<AuthResult<{ userId: string; verificationCode: string }>> {
  if (!payload.acceptedTerms) {
    return { success: false, error: "TERMS_NOT_ACCEPTED", message: "You must accept the terms and conditions" };
  }
  if (payload.password !== payload.confirmPassword) {
    return { success: false, error: "PASSWORDS_DO_NOT_MATCH", message: "Passwords do not match" };
  }

  const existingEmail = findByEmail(payload.email);
  if (existingEmail) {
    return { success: false, error: "EMAIL_TAKEN", message: "This email is already registered" };
  }

  const existingUsername = findByUsername(payload.username);
  if (existingUsername) {
    return { success: false, error: "USERNAME_TAKEN", message: "This username is already taken" };
  }

  const passwordHash = await hashPassword(payload.password);
  const verificationCode = generateCode(6);
  const now = Date.now();

  const user: User = {
    id: generateId(),
    fullName: payload.fullName,
    username: payload.username,
    email: payload.email.toLowerCase(),
    passwordHash,
    emailVerified: false,
    verificationCode,
    verificationExpiry: now + CODE_TTL,
    resetCode: null,
    resetExpiry: null,
    avatarUrl: null,
    role: "user",
    createdAt: now,
    updatedAt: now,
    settings: {
      theme: "dark",
      notifications: {
        email: true,
        streak: true,
        achievements: true,
        weekly: true,
      },
      rememberMe: false,
    },
  };

  const users = loadUsers();
  users.push(user);
  saveUsers(users);

  return {
    success: true,
    data: { userId: user.id, verificationCode },
    message: `Verification code sent to ${payload.email}. Your code is: ${verificationCode}`,
  };
}

export async function verifyEmail(
  payload: VerifyEmailPayload
): Promise<AuthResult<{ token: string; refreshToken: string; user: User }>> {
  const user = findById(payload.userId);
  if (!user) {
    return { success: false, error: "USER_NOT_FOUND", message: "User not found" };
  }
  if (user.emailVerified) {
    return { success: false, error: "INVALID_CODE", message: "Email is already verified" };
  }
  if (user.verificationCode !== payload.code) {
    return { success: false, error: "INVALID_CODE", message: "Invalid verification code" };
  }
  if (user.verificationExpiry && Date.now() > user.verificationExpiry) {
    return { success: false, error: "CODE_EXPIRED", message: "Verification code has expired. Please request a new one." };
  }

  updateUser(user.id, {
    emailVerified: true,
    verificationCode: null,
    verificationExpiry: null,
  });

  const verified = findById(user.id)!;
  const token = createToken({ userId: user.id, email: user.email }, TOKEN_TTL);
  const refreshToken = createToken({ userId: user.id, type: "refresh" }, REFRESH_TTL);

  return {
    success: true,
    data: { token, refreshToken, user: verified },
    message: "Email verified successfully! Welcome to AI Nexus.",
  };
}

export async function resendVerificationCode(userId: string): Promise<AuthResult<{ verificationCode: string }>> {
  const user = findById(userId);
  if (!user) return { success: false, error: "USER_NOT_FOUND" };
  if (user.emailVerified) return { success: false, error: "INVALID_CODE", message: "Email already verified" };

  const verificationCode = generateCode(6);
  updateUser(userId, {
    verificationCode,
    verificationExpiry: Date.now() + CODE_TTL,
  });

  return {
    success: true,
    data: { verificationCode },
    message: `New verification code: ${verificationCode}`,
  };
}

export async function login(
  payload: LoginPayload
): Promise<AuthResult<{ token: string; refreshToken: string; user: User }>> {
  const user = findByEmail(payload.email);
  if (!user) {
    return { success: false, error: "INVALID_CREDENTIALS", message: "Invalid email or password" };
  }
  if (!user.emailVerified) {
    return {
      success: false,
      error: "EMAIL_NOT_VERIFIED",
      message: "Please verify your email before logging in. Check your inbox for the code.",
      data: { userId: user.id } as any,
    };
  }

  const valid = await verifyPassword(payload.password, user.passwordHash);
  if (!valid) {
    return { success: false, error: "INVALID_CREDENTIALS", message: "Invalid email or password" };
  }

  const ttl = payload.rememberMe ? REFRESH_TTL : TOKEN_TTL;
  const token = createToken({ userId: user.id, email: user.email }, ttl);
  const refreshToken = createToken({ userId: user.id, type: "refresh" }, REFRESH_TTL);

  updateUser(user.id, { settings: { ...user.settings, rememberMe: payload.rememberMe ?? false } });

  return {
    success: true,
    data: { token, refreshToken, user },
    message: `Welcome back, ${user.fullName.split(" ")[0]}!`,
  };
}

export async function logout(): Promise<void> {
  // In real backend: invalidate token on server
  // Frontend: handled by clearing the store
}

export async function forgotPassword(payload: ForgotPasswordPayload): Promise<AuthResult<{ userId: string; resetCode: string }>> {
  const user = findByEmail(payload.email);
  if (!user) {
    // Return success to prevent email enumeration
    return { success: true, message: "If that email exists, a reset code has been sent." };
  }

  const resetCode = generateCode(6);
  updateUser(user.id, {
    resetCode,
    resetExpiry: Date.now() + CODE_TTL,
  });

  return {
    success: true,
    data: { userId: user.id, resetCode },
    message: `Password reset code: ${resetCode} (In production this would be emailed to ${user.email})`,
  };
}

export async function resetPassword(payload: ResetPasswordPayload): Promise<AuthResult> {
  const user = findById(payload.userId);
  if (!user) return { success: false, error: "USER_NOT_FOUND" };
  if (!user.resetCode || user.resetCode !== payload.code) {
    return { success: false, error: "INVALID_CODE", message: "Invalid reset code" };
  }
  if (user.resetExpiry && Date.now() > user.resetExpiry) {
    return { success: false, error: "CODE_EXPIRED", message: "Reset code has expired" };
  }

  const passwordHash = await hashPassword(payload.newPassword);
  updateUser(user.id, { passwordHash, resetCode: null, resetExpiry: null });

  return { success: true, message: "Password reset successfully. You can now log in." };
}

export async function checkUsernameAvailable(username: string): Promise<boolean> {
  return !findByUsername(username);
}

export async function updateProfile(userId: string, patch: Partial<Pick<User, "fullName" | "username" | "avatarUrl">>): Promise<AuthResult<User>> {
  const user = findById(userId);
  if (!user) return { success: false, error: "USER_NOT_FOUND" };

  if (patch.username && patch.username !== user.username) {
    const taken = findByUsername(patch.username);
    if (taken) return { success: false, error: "USERNAME_TAKEN", message: "Username is already taken" };
  }

  updateUser(userId, patch);
  const updated = findById(userId)!;
  return { success: true, data: updated };
}

export async function changePassword(userId: string, currentPassword: string, newPassword: string): Promise<AuthResult> {
  const user = findById(userId);
  if (!user) return { success: false, error: "USER_NOT_FOUND" };

  const valid = await verifyPassword(currentPassword, user.passwordHash);
  if (!valid) return { success: false, error: "INVALID_CREDENTIALS", message: "Current password is incorrect" };

  const passwordHash = await hashPassword(newPassword);
  updateUser(userId, { passwordHash });
  return { success: true, message: "Password changed successfully" };
}
