"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  clearStoredTokens,
  getStoredAccessToken,
  onUnauthorized,
} from "@/services/api-client";
import { authService } from "../services/auth.service";
import type { AuthUser } from "../types/admin.types";

interface AdminAuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string, roleCode?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<AuthUser | null>;
}

const AdminAuthContext = createContext<AdminAuthContextValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = useCallback(async (): Promise<AuthUser | null> => {
    const token = getStoredAccessToken();
    if (!token) {
      setUser(null);
      return null;
    }
    try {
      const profile = await authService.getMe();
      setUser(profile);
      return profile;
    } catch {
      clearStoredTokens();
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    const unsubscribe = onUnauthorized(() => {
      if (active) setUser(null);
    });

    (async () => {
      const token = getStoredAccessToken();
      if (!token) {
        if (active) setLoading(false);
        return;
      }
      try {
        const profile = await authService.getMe();
        if (active) setUser(profile);
      } catch {
        clearStoredTokens();
        if (active) setUser(null);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const login = useCallback(
    async (email: string, password: string, roleCode?: string) => {
      const response = await authService.login(email, password, roleCode);
      setUser(response.user);
      // Hydrate full /auth/me payload in background so party/org details are ready
      void refreshProfile();
    },
    [refreshProfile],
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  const value = useMemo<AdminAuthContextValue>(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      login,
      logout,
      refreshProfile,
    }),
    [user, loading, login, logout, refreshProfile],
  );

  return (
    <AdminAuthContext.Provider value={value}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth(): AdminAuthContextValue {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) {
    throw new Error("useAdminAuth must be used inside AdminAuthProvider.");
  }
  return ctx;
}
