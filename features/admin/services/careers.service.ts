import { apiList, apiRequest } from "@/services/api-client";
import type {
  CareerApplicationRecord,
  CareerApplicationStatus,
  CareerPostPayload,
  CareerPostRecord,
  CareerStatus,
  CreateCareerApplicationPayload,
  EmploymentType,
  ListResult,
} from "../types/admin.types";

export interface CareerPostQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: CareerStatus | "";
  employmentType?: EmploymentType | "";
  sortBy?: "title" | "slug" | "experience" | "status" | "lastDate" | "createdAt" | "updatedAt";
  orderBy?: "asc" | "desc";
}

export interface CareerApplicationQuery {
  page?: number;
  limit?: number;
  search?: string;
  careerPostId?: string;
  status?: CareerApplicationStatus | "";
  sortBy?: "name" | "email" | "experience" | "status" | "createdAt" | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const careersService = {
  listPublicPosts(query: CareerPostQuery = {}): Promise<ListResult<CareerPostRecord>> {
    return apiList<CareerPostRecord>("/careers/posts", {
      query: { ...query },
      auth: false,
      skipRefresh: true,
    });
  },

  listPostsAdmin(query: CareerPostQuery = {}): Promise<ListResult<CareerPostRecord>> {
    return apiList<CareerPostRecord>("/careers/posts/admin", {
      query: { ...query },
    });
  },

  createPost(payload: CareerPostPayload): Promise<CareerPostRecord> {
    return apiRequest<CareerPostRecord>("/careers/posts", {
      method: "POST",
      body: payload,
    });
  },

  updatePost(
    id: string,
    payload: Partial<CareerPostPayload>,
  ): Promise<CareerPostRecord> {
    return apiRequest<CareerPostRecord>(
      `/careers/posts/${encodeURIComponent(id)}`,
      { method: "PATCH", body: payload },
    );
  },

  removePost(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/careers/posts/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },

  submitApplication(
    payload: CreateCareerApplicationPayload,
  ): Promise<CareerApplicationRecord> {
    return apiRequest<CareerApplicationRecord>("/careers/applications", {
      method: "POST",
      body: payload,
      auth: false,
      skipRefresh: true,
    });
  },

  listApplications(
    query: CareerApplicationQuery = {},
  ): Promise<ListResult<CareerApplicationRecord>> {
    return apiList<CareerApplicationRecord>("/careers/applications", {
      query: { ...query },
    });
  },

  updateApplication(
    id: string,
    payload: Partial<CreateCareerApplicationPayload> & {
      status?: CareerApplicationStatus;
    },
  ): Promise<CareerApplicationRecord> {
    return apiRequest<CareerApplicationRecord>(
      `/careers/applications/${encodeURIComponent(id)}`,
      { method: "PATCH", body: payload },
    );
  },

  removeApplication(id: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/careers/applications/${encodeURIComponent(id)}`,
      { method: "DELETE" },
    );
  },
};
