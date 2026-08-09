import { create } from "zustand";
import type { User, AuthState } from "@/types/auth";

export const DEFAULT_USER: User = {
  id: "usr_ekshitha",
  fullName: "Ekshitha",
  username: "ekshitha",
  email: "ekshitha@ainexus.ai",
  passwordHash: "demo_hash",
  emailVerified: true,
  verificationCode: null,
  verificationExpiry: null,
  resetCode: null,
  resetExpiry: null,
  avatarUrl: null,
  role: "user",
  createdAt: Date.now(),
  updatedAt: Date.now(),
  settings: {
    theme: "dark",
    notifications: {
      email: true,
      streak: true,
      achievements: true,
      weekly: true,
    },
    rememberMe: true,
  },
};

interface AuthStore extends AuthState {
  setUser: (user: User, token: string, refreshToken: string) => void;
  clearAuth: () => void;
  updateUser: (partial: Partial<User>) => void;
  checkTokenValidity: () => boolean;
}

export const useAuthStore = create<AuthStore>()((set, get) => ({
  user: DEFAULT_USER,
  token: "always_valid_token",
  refreshToken: "always_valid_token",
  isAuthenticated: true,
  isLoading: false,

  setUser: (user, token, refreshToken) => {
    set({ user, token, refreshToken, isAuthenticated: true, isLoading: false });
  },

  clearAuth: () => {
    // Reset to default user instead of locking out
    set({
      user: DEFAULT_USER,
      token: "always_valid_token",
      refreshToken: "always_valid_token",
      isAuthenticated: true,
      isLoading: false,
    });
  },

  updateUser: (partial) => {
    const current = get().user || DEFAULT_USER;
    set({ user: { ...current, ...partial, updatedAt: Date.now() } });
  },

  checkTokenValidity: () => {
    return true; // Always valid — login auth disabled
  },
}));

export const selectUser = (s: AuthStore) => s.user ?? DEFAULT_USER;
export const selectIsAuthenticated = () => true;
export const selectToken = () => "always_valid_token";
