"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

type AuthState = {
  isAuthenticated: boolean;
  member: { name: string; studentId: string; slug: string } | null;
  login: (member: { name: string; studentId: string; slug: string }) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      member: null,
      login: (member) => set({ isAuthenticated: true, member }),
      logout: () => set({ isAuthenticated: false, member: null }),
    }),
    { name: "likelion-tuk-auth" }
  )
);
