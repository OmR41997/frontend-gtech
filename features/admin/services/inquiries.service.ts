import { apiList, apiRequest } from "@/services/api-client";
import type {
  InquiryPayload,
  InquiryRecord,
  InquiryStatus,
  ListResult,
} from "../types/admin.types";

export interface InquiryQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: InquiryStatus | "";
  sortBy?: "name" | "email" | "status" | "createdAt" | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const inquiriesService = {
  submitPublic(payload: Omit<InquiryPayload, "status">): Promise<InquiryRecord> {
    return apiRequest<InquiryRecord>("/inquiries", {
      method: "POST",
      body: payload,
      auth: false,
      skipRefresh: true,
    });
  },

  list(query: InquiryQuery = {}): Promise<ListResult<InquiryRecord>> {
    return apiList<InquiryRecord>("/inquiries", { query: { ...query } });
  },

  get(id: string): Promise<InquiryRecord> {
    return apiRequest<InquiryRecord>(`/inquiries/${encodeURIComponent(id)}`);
  },

  update(id: string, payload: Partial<InquiryPayload>): Promise<InquiryRecord> {
    return apiRequest<InquiryRecord>(`/inquiries/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: payload,
    });
  },

  remove(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/inquiries/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },
};
