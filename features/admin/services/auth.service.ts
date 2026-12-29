import {
  apiRequest,
  apiRequestRaw,
  clearStoredTokens,
  getStoredRefreshToken,
  storeTokens,
} from "@/services/api-client";
import type {
  AuthUser,
  LoginResponse,
  UpdateMePayload,
} from "../types/admin.types";

export const authService = {
  async login(email: string, password: string, roleCode?: string): Promise<LoginResponse> {
    const body: Record<string, string> = { email, password };
    if (roleCode?.trim()) {
      body.roleCode = roleCode.trim();
    }
    const response = await apiRequestRaw<LoginResponse>("/auth/login", {
      method: "POST",
      body,
      auth: false,
      skipRefresh: true,
    });
    if (response?.token?.access && response?.token?.refresh) {
      storeTokens(response.token.access, response.token.refresh);
    }
    return response;
  },

  async logout(): Promise<void> {
    const refreshToken = getStoredRefreshToken();
    try {
      await apiRequestRaw("/auth/logout", {
        method: "POST",
        body: refreshToken ? { refreshToken } : {},
        skipRefresh: true,
      });
    } catch {
      // Clear local session even if server token is already revoked
    } finally {
      clearStoredTokens();
    }
  },

  async getMe(): Promise<AuthUser> {
    return apiRequest<AuthUser>("/auth/me", { method: "GET" });
  },

  async updateMe(payload: UpdateMePayload): Promise<AuthUser> {
    return apiRequest<AuthUser>("/auth/me", {
      method: "PATCH",
      body: payload,
    });
  },

  async changePassword(payload: {
    currentPassword: string;
    newPassword: string;
  }): Promise<unknown> {
    return apiRequest("/auth/change-password", {
      method: "POST",
      body: payload,
    });
  },
};
