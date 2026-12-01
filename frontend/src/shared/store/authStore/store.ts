import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

import type { AuthState, AuthUser } from "./types";

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      setAuth: (accessToken, user) =>
        set({
          token: accessToken,
          user,
          isAuthenticated: true,
        }),

      setToken: (accessToken) =>
        set({
          token: accessToken,
          isAuthenticated: true,
        }),

      setUser: (user: AuthUser) => set({ user }),

      clearAuth: () =>
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        }),
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
