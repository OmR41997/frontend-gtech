import type { PaginationMeta } from "@/services/api-client";

export type RecordStatus = "active" | "inactive";
export type CrudAction = "create" | "read" | "update" | "delete" | "export";
export type PermissionScope = "all" | "own" | "organization";
export type PermissionEffect = "allow" | "deny";

export const APP_MODULES = [
  "heroes",
  "products",
  "clients",
  "careers",
  "inquiries",
  "testimonials",
  "organizations",
  "parties",
  "policies",
  "roles",
  "users",
] as const;

export type AppModuleKey = (typeof APP_MODULES)[number];

export interface PermissionMatrixEntry {
  module: AppModuleKey;
  actions: CrudAction[];
  scope: PermissionScope;
  effect?: PermissionEffect;
}

export interface AuthUser {
  id: string;
  name?: string;
  email: string;
  role?: string | RoleRecord;
  organization?: string | OrganizationRecord;
  avatar?: string;
  status: RecordStatus;
  permission?: PermissionMatrixEntry[];
  party?: PartyRecord;
  roles?: RoleRecord[];
}

export interface LoginResponse {
  status: number;
  success: boolean;
  message: string;
  user: AuthUser;
  token: {
    access: string;
    refresh: string;
  };
  timestamp: string;
}

export interface ListResult<T> {
  data: T[];
  meta: PaginationMeta;
}

/* ----------------------------- Hero Slides ----------------------------- */

export type HeroTextAlignment = "left" | "center" | "right";

export interface HeroRecord {
  _id?: string;
  id: string;
  category?: string | null;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt?: string | null;
  ctaLabel?: string | null;
  ctaHref?: string | null;
  textAlignment: HeroTextAlignment;
  order: number;
  status: RecordStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface HeroPayload {
  category?: string;
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt?: string;
  ctaLabel?: string;
  ctaHref?: string;
  textAlignment?: HeroTextAlignment;
  order?: number;
  status?: RecordStatus;
}

/* ------------------------------- Products ------------------------------ */

export type ProductCategory = "hardware" | "software";
export type SoftwarePlatform = "desktop" | "web" | "mobile" | "cloud";

export interface ProductVariantRecord {
  name: string;
  sku?: string | null;
  imageUrl: string;
  specs?: string[];
}

export interface ProductVariantPayload {
  name: string;
  sku?: string;
  imageUrl: string;
  specs?: string[];
}

export interface CategoryParentRef {
  _id?: string;
  id: string;
  name: string;
  slug: string;
}

export interface CategoryRecord {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  parentId?: string | CategoryParentRef | null;
  description?: string | null;
  imageUrl?: string | null;
  order: number;
  status: RecordStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CategoryTreeNode extends CategoryRecord {
  children: CategoryTreeNode[];
}

export interface CategoryPayload {
  name: string;
  parentId?: string | null;
  description?: string;
  imageUrl?: string;
  order?: number;
  status?: RecordStatus;
}

export interface ProductRecord {
  _id?: string;
  id: string;
  category: ProductCategory;
  subCategory?: string | null;
  categoryId?: string | CategoryParentRef | null;
  name: string;
  slug: string;
  imageUrl: string;
  imageAlt?: string | null;
  summary: string;
  features?: string[];
  note?: string | null;
  isFeatured: boolean;
  order: number;
  status: RecordStatus;
  // Software-specific fields
  version?: string | null;
  platforms?: SoftwarePlatform[];
  downloadUrl?: string | null;
  demoUrl?: string | null;
  systemRequirements?: string[];
  // Hardware-specific fields
  brand?: string | null;
  warranty?: string | null;
  variants?: ProductVariantRecord[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductPayload {
  category: ProductCategory;
  subCategory?: string;
  categoryId?: string | null;
  name: string;
  imageUrl: string;
  imageAlt?: string;
  summary: string;
  features?: string[];
  note?: string;
  isFeatured?: boolean;
  order?: number;
  status?: RecordStatus;
  // Software-specific fields (software only)
  version?: string;
  platforms?: SoftwarePlatform[];
  downloadUrl?: string;
  demoUrl?: string;
  systemRequirements?: string[];
  // Hardware-specific fields (hardware only)
  brand?: string;
  warranty?: string;
  variants?: ProductVariantPayload[];
}

/* ------------------------------- Clients ------------------------------- */

export interface ClientRecord {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
  website?: string | null;
  industry?: string | null;
  description?: string | null;
  contactPerson?: string | null;
  email?: string | null;
  phone?: string | null;
  country?: string | null;
  status: RecordStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClientPayload {
  name: string;
  logo?: string;
  website?: string;
  industry?: string;
  description?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  country?: string;
  status?: RecordStatus;
}

/* ------------------------------- Careers ------------------------------- */

export type CareerStatus = "draft" | "published" | "closed";
export type EmploymentType = "full_time" | "part_time" | "remote" | "intern";
export type CareerApplicationStatus =
  | "pending"
  | "reviewing"
  | "shortlisted"
  | "interview_scheduled"
  | "selected"
  | "rejected"
  | "withdrawn";

export interface SalaryRange {
  min: number;
  max: number;
}

export interface CareerPostRecord {
  _id?: string;
  id: string;
  title: string;
  slug: string;
  employmentType?: EmploymentType | null;
  experience: string;
  qualification: string;
  location?: string | null;
  salary?: SalaryRange | null;
  description?: string | null;
  requirements?: string[];
  responsibilities?: string[];
  lastDate?: string | null;
  status: CareerStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CareerPostPayload {
  title: string;
  employmentType?: EmploymentType;
  experience: string;
  qualification: string;
  location?: string;
  salary?: SalaryRange;
  description?: string;
  requirements?: string[];
  responsibilities?: string[];
  lastDate?: string;
  status?: CareerStatus;
}

export interface CareerApplicationRecord {
  _id?: string;
  id: string;
  careerPostId: string | { _id?: string; id?: string; title?: string; slug?: string };
  name: string;
  email: string;
  mobile: string;
  experience?: number | null;
  currentCompany?: string | null;
  currentDesignation?: string | null;
  expectedSalary?: string | null;
  noticePeriod?: string | null;
  resumeUrl: string;
  coverLetter?: string | null;
  status: CareerApplicationStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateCareerApplicationPayload {
  careerPostId: string;
  name: string;
  email: string;
  mobile: string;
  experience?: number;
  currentCompany?: string;
  currentDesignation?: string;
  expectedSalary?: string;
  noticePeriod?: string;
  resumeUrl: string;
  coverLetter?: string;
}

/* ------------------------------ Inquiries ------------------------------ */

export type InquiryStatus = "pending" | "resolved" | "rejected";

export interface InquiryRecord {
  _id?: string;
  id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  message: string;
  address: string;
  status: InquiryStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface InquiryPayload {
  name: string;
  email?: string;
  phone?: string;
  message: string;
  address: string;
  status?: InquiryStatus;
}

/* ----------------------------- Testimonials ---------------------------- */

export interface TestimonialRecord {
  _id?: string;
  id: string;
  name: string;
  company?: string | null;
  message: string;
  imageUrl?: string | null;
  rating?: number | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialPayload {
  name: string;
  company?: string;
  message: string;
  imageUrl?: string;
  rating?: number;
}

/* --------------------- Organizations & Settings ------------------------ */

export type OrganizationType = "super-admin" | "vendor" | "franchise";

export interface OrganizationRecord {
  _id?: string;
  id: string;
  name: string;
  slug: string;
  code: string;
  type: OrganizationType;
  userId?: string;
  policyIds?: string[];
  status: RecordStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface PartyRecord {
  _id?: string;
  id: string;
  displayName?: string;
  legalName?: string;
  type?: string;
  imageUrl?: string;
  email?: string;
  phone?: string;
  status?: RecordStatus;
  organizationId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RoleRecord {
  _id?: string;
  id: string;
  rolecode: string;
  name: string;
  slug: string;
  policyIds?: string[];
  permissionMatrix: PermissionMatrixEntry[];
  status: RecordStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface RolePayload {
  roleCode: string;
  name: string;
  policyIds?: string[];
  permissionMatrix?: PermissionMatrixEntry[];
}

export interface PolicyRecord {
  _id?: string;
  id: string;
  name: string;
  slug?: string;
  description?: string | null;
  permissions: PermissionMatrixEntry[];
  status: RecordStatus;
  createdAt?: string;
  updatedAt?: string;
}

export interface PolicyPayload {
  name: string;
  description?: string;
  permissions: PermissionMatrixEntry[];
}

export interface UserRecord {
  _id?: string;
  id: string;
  email: string;
  name?: string;
  status: RecordStatus;
  roleId?: string[];
  roles?: Array<{ _id?: string; id?: string; name?: string; rolecode?: string }>;
  partyId?: string | PartyRecord;
  party?: PartyRecord;
  organization?: OrganizationRecord;
  createdAt?: string;
  updatedAt?: string;
}

export interface UpdateMePayload {
  email?: string;
  name?: string;
  party?: {
    displayName?: string;
    legalName?: string;
    imageUrl?: string;
  };
  organization?: {
    name?: string;
    code?: string;
    type?: OrganizationType;
  };
}

export interface CreateUserPayload {
  email: string;
  password: string;
  name?: string;
  role?: {
    roleCode: string;
    name?: string;
  };
  organization?: {
    name: string;
    code?: string;
    type: OrganizationType;
  };
}

export interface UpdateUserPayload {
  email?: string;
  password?: string;
  name?: string;
  status?: RecordStatus;
  role?: {
    roleCode: string;
    name?: string;
  };
  organization?: {
    name?: string;
    code?: string;
    type?: OrganizationType;
    status?: RecordStatus;
  };
}
