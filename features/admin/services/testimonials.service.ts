import { apiList, apiRequest } from "@/services/api-client";
import type {
  ListResult,
  TestimonialPayload,
  TestimonialRecord,
} from "../types/admin.types";

export interface TestimonialQuery {
  page?: number;
  limit?: number;
  search?: string;
  rating?: number | "";
  sortBy?: "name" | "company" | "rating" | "createdAt" | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const testimonialsService = {
  listPublic(query: TestimonialQuery = {}): Promise<ListResult<TestimonialRecord>> {
    return apiList<TestimonialRecord>("/testimonials", {
      query: { ...query },
      auth: false,
      skipRefresh: true,
    });
  },

  list(query: TestimonialQuery = {}): Promise<ListResult<TestimonialRecord>> {
    return apiList<TestimonialRecord>("/testimonials", {
      query: { ...query },
    });
  },

  create(payload: TestimonialPayload): Promise<TestimonialRecord> {
    return apiRequest<TestimonialRecord>("/testimonials", {
      method: "POST",
      body: payload,
    });
  },

  update(
    id: string,
    payload: Partial<TestimonialPayload>,
  ): Promise<TestimonialRecord> {
    return apiRequest<TestimonialRecord>(
      `/testimonials/${encodeURIComponent(id)}`,
      { method: "PATCH", body: payload },
    );
  },

  remove(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/testimonials/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },
};
