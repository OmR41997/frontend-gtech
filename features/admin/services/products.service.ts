import { apiList, apiRequest } from "@/services/api-client";
import type {
  CategoryPayload,
  CategoryRecord,
  CategoryTreeNode,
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
  categoryId?: string;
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

export interface CategoryQuery {
  page?: number;
  limit?: number;
  search?: string;
  parentId?: string;
  status?: RecordStatus | "";
  sortBy?: "order" | "name" | "status" | "createdAt" | "updatedAt";
  orderBy?: "asc" | "desc";
}

export const productsService = {
  /* --------------------------- Categories --------------------------- */

  listCategoriesPublic(
    query: CategoryQuery = {},
  ): Promise<ListResult<CategoryRecord>> {
    return apiList<CategoryRecord>("/products/categories", {
      query: { ...query },
      auth: false,
      skipRefresh: true,
    });
  },

  getCategoryTreePublic(): Promise<CategoryTreeNode[]> {
    return apiRequest<CategoryTreeNode[]>("/products/categories/tree", {
      auth: false,
      skipRefresh: true,
    });
  },

  listCategoriesAdmin(
    query: CategoryQuery = {},
  ): Promise<ListResult<CategoryRecord>> {
    return apiList<CategoryRecord>("/products/categories/admin", {
      query: { ...query },
    });
  },

  getCategoryTreeAdmin(): Promise<CategoryTreeNode[]> {
    return apiRequest<CategoryTreeNode[]>("/products/categories/admin/tree");
  },

  getCategoryAdmin(idOrSlug: string): Promise<CategoryRecord> {
    return apiRequest<CategoryRecord>(
      `/products/categories/admin/${encodeURIComponent(idOrSlug)}`,
    );
  },

  createCategory(payload: CategoryPayload): Promise<CategoryRecord> {
    return apiRequest<CategoryRecord>("/products/categories", {
      method: "POST",
      body: payload,
    });
  },

  updateCategory(
    idOrSlug: string,
    payload: Partial<CategoryPayload>,
  ): Promise<CategoryRecord> {
    return apiRequest<CategoryRecord>(
      `/products/categories/${encodeURIComponent(idOrSlug)}`,
      {
        method: "PATCH",
        body: payload,
      },
    );
  },

  removeCategory(idOrSlug: string): Promise<{ deleted: true; id: string }> {
    return apiRequest<{ deleted: true; id: string }>(
      `/products/categories/${encodeURIComponent(idOrSlug)}`,
      { method: "DELETE" },
    );
  },

  /* ---------------------------- Products ---------------------------- */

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
