import { apiList, apiRequest } from "@/services/api-client";
import type {
  ListResult,
  ProductCategory,
  ProductPayload,
  ProductRecord,
  RecordStatus,
  SoftwarePlatform,
} from "../types/admin.types";

export interface ProductQuery {
  page?: number;
  limit?: number;
  search?: string;
  category?: ProductCategory | "";
  subCategory?: string;
  platform?: SoftwarePlatform | "";
  isFeatured?: boolean;
  status?: RecordStatus | "";
  sortBy?:
    | "order"
    | "name"
    | "category"
    | "status"
    | "createdAt"
    | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const productsService = {
  listPublic(query: ProductQuery = {}): Promise<ListResult<ProductRecord>> {
    return apiList<ProductRecord>("/products", {
      query: { ...query },
      auth: false,
      skipRefresh: true,
    });
  },

  getPublic(idOrSlug: string): Promise<ProductRecord> {
    return apiRequest<ProductRecord>(
      `/products/${encodeURIComponent(idOrSlug)}`,
      {
        auth: false,
        skipRefresh: true,
      },
    );
  },

  listAdmin(query: ProductQuery = {}): Promise<ListResult<ProductRecord>> {
    return apiList<ProductRecord>("/products/admin", { query: { ...query } });
  },

  getAdmin(idOrSlug: string): Promise<ProductRecord> {
    return apiRequest<ProductRecord>(
      `/products/admin/${encodeURIComponent(idOrSlug)}`,
    );
  },

  create(payload: ProductPayload): Promise<ProductRecord> {
    return apiRequest<ProductRecord>("/products", {
      method: "POST",
      body: payload,
    });
  },

  update(
    idOrSlug: string,
    payload: Partial<ProductPayload>,
  ): Promise<ProductRecord> {
    return apiRequest<ProductRecord>(
      `/products/${encodeURIComponent(idOrSlug)}`,
      {
        method: "PATCH",
        body: payload,
      },
    );
  },

  remove(idOrSlug: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/products/${encodeURIComponent(idOrSlug)}`,
      { method: "DELETE" },
    );
  },
};
