export interface User {
  id: string;
  fullName: string;
  username: string;
  email: string;
  passwordHash: string;
  emailVerified: boolean;
  verificationCode: string | null;
  verificationExpiry: number | null;
  resetCode: string | null;
  resetExpiry: number | null;
  avatarUrl: string | null;
  role: "user" | "admin";
  createdAt: number;
  updatedAt: number;
  settings: UserSettings;
}

export interface UserSettings {
  theme: "dark" | "light" | "system";
  notifications: {
    email: boolean;
    streak: boolean;
    achievements: boolean;
    weekly: boolean;
  };
  rememberMe: boolean;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegisterPayload {
  fullName: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  acceptedTerms: boolean;
}

export interface VerifyEmailPayload {
  userId: string;
  code: string;
}

export interface ForgotPasswordPayload {
  email: string;
}

export interface ResetPasswordPayload {
  userId: string;
  code: string;
  newPassword: string;
}

export type AuthError =
  | "INVALID_CREDENTIALS"
  | "USER_NOT_FOUND"
  | "EMAIL_NOT_VERIFIED"
  | "EMAIL_TAKEN"
  | "USERNAME_TAKEN"
  | "INVALID_CODE"
  | "CODE_EXPIRED"
  | "WEAK_PASSWORD"
  | "PASSWORDS_DO_NOT_MATCH"
  | "TERMS_NOT_ACCEPTED"
  | "UNKNOWN";

export interface AuthResult<T = void> {
  success: boolean;
  data?: T;
  error?: AuthError;
  message?: string;
}
