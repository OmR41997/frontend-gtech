"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ExternalLinkIcon } from "@/components/shared/Icons";
import type { PaginationMeta } from "@/services/api-client";
import { getApiErrorMessage } from "@/services/api-error";
import { careersService } from "../services/careers.service";
import type {
  CareerApplicationRecord,
  CareerApplicationStatus,
  CareerPostPayload,
  CareerPostRecord,
  CareerStatus,
  EmploymentType,
} from "../types/admin.types";
import {
  EditIcon,
  PlusIcon,
  RefreshIcon,
  SearchIcon,
  TrashIcon,
} from "./ui/AdminIcons";
import { ConfirmDialog } from "./ui/ConfirmDialog";
import {
  EmptyState,
  getRecordId,
  INPUT_CLASS,
  LABEL_CLASS,
  LoadingRows,
} from "./ui/EmptyState";
import { Modal } from "./ui/Modal";
import { Pagination } from "./ui/Pagination";
import { formatLabel, StatusBadge } from "./ui/StatusBadge";
import { useToast } from "./ui/Toast";

const INITIAL_META: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1,
  hasNextPage: false,
  hasPrevPage: false,
};

const APPLICATION_STATUSES: CareerApplicationStatus[] = [
  "pending",
  "reviewing",
  "shortlisted",
  "interview_scheduled",
  "selected",
  "rejected",
  "withdrawn",
];

interface PostFormState {
  title: string;
  employmentType: EmploymentType;
  experience: string;
  qualification: string;
  location: string;
  salaryMin: string;
  salaryMax: string;
  description: string;
  requirements: string;
  responsibilities: string;
  lastDate: string;
}

const EMPTY_POST_FORM: PostFormState = {
  title: "",
  employmentType: "full_time",
  experience: "",
  qualification: "",
  location: "Bilaspur (CG)",
  salaryMin: "",
  salaryMax: "",
  description: "",
  requirements: "",
  responsibilities: "",
  lastDate: "",
};

function toPostFormState(post: CareerPostRecord): PostFormState {
  return {
    title: post.title,
    employmentType: post.employmentType ?? "full_time",
    experience: String(post.experience ?? ""),
    qualification: post.qualification ?? "",
    location: post.location ?? "",
    salaryMin: post.salary?.min !== undefined ? String(post.salary.min) : "",
    salaryMax: post.salary?.max !== undefined ? String(post.salary.max) : "",
    description: post.description ?? "",
    requirements: (post.requirements ?? []).join("\n"),
    responsibilities: (post.responsibilities ?? []).join("\n"),
    lastDate: post.lastDate ? post.lastDate.slice(0, 10) : "",
  };
}

function getPostTitle(
  postRef: CareerApplicationRecord["careerPostId"],
  posts: CareerPostRecord[],
): string {
  if (typeof postRef === "object" && postRef?.title) {
    return postRef.title;
  }
  const id = typeof postRef === "string" ? postRef : postRef?._id || postRef?.id;
  const matched = posts.find((p) => p._id === id || p.id === id);
  return matched?.title || (id ? `Post ${id.slice(0, 8)}` : "—");
}

export function CareersManager() {
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get("tab") === "applications" ? "applications" : "posts";
  const toast = useToast();

  const [activeTab, setActiveTab] = useState<"posts" | "applications">(
    initialTab,
  );

  /* ----------------------------- Posts State ----------------------------- */
  const [posts, setPosts] = useState<CareerPostRecord[]>([]);
  const [postsMeta, setPostsMeta] = useState<PaginationMeta>(INITIAL_META);
  const [postsLoading, setPostsLoading] = useState(true);
  const [postSearch, setPostSearch] = useState("");
  const [postStatusFilter, setPostStatusFilter] = useState<CareerStatus | "">("");
  const [postPage, setPostPage] = useState(1);

  const [postModalOpen, setPostModalOpen] = useState(false);
  const [editingPost, setEditingPost] = useState<CareerPostRecord | null>(null);
  const [postForm, setPostForm] = useState<PostFormState>(EMPTY_POST_FORM);
  const [savingPost, setSavingPost] = useState(false);
  const [postFormError, setPostFormError] = useState<string | null>(null);
  const [deletePostTarget, setDeletePostTarget] =
    useState<CareerPostRecord | null>(null);
  const [deletingPost, setDeletingPost] = useState(false);

  /* ------------------------- Applications State -------------------------- */
  const [applications, setApplications] = useState<CareerApplicationRecord[]>(
    [],
  );
  const [appsMeta, setAppsMeta] = useState<PaginationMeta>(INITIAL_META);
  const [appsLoading, setAppsLoading] = useState(true);
  const [appSearch, setAppSearch] = useState("");
  const [appStatusFilter, setAppStatusFilter] = useState<
    CareerApplicationStatus | ""
  >("");
  const [appPage, setAppPage] = useState(1);
  const [selectedApp, setSelectedApp] =
    useState<CareerApplicationRecord | null>(null);
  const [deleteAppTarget, setDeleteAppTarget] =
    useState<CareerApplicationRecord | null>(null);
  const [deletingApp, setDeletingApp] = useState(false);

  const [postsReloadKey, setPostsReloadKey] = useState(0);
  const [appsReloadKey, setAppsReloadKey] = useState(0);

  const loadPosts = useCallback(() => {
    setPostsLoading(true);
    setPostsReloadKey((k) => k + 1);
  }, []);

  const loadApplications = useCallback(() => {
    setAppsLoading(true);
    setAppsReloadKey((k) => k + 1);
  }, []);

  useEffect(() => {
    let active = true;
    careersService
      .listPostsAdmin({
        page: postPage,
        limit: 10,
        search: postSearch.trim() || undefined,
        status: postStatusFilter || undefined,
      })
      .then((result) => {
        if (!active) return;
        setPosts(result.data);
        setPostsMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(getApiErrorMessage(err, "Failed to load career posts."));
        }
      })
      .finally(() => {
        if (active) setPostsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [postPage, postSearch, postStatusFilter, postsReloadKey, toast]);

  useEffect(() => {
    if (activeTab !== "applications") return;
    let active = true;
    careersService
      .listApplications({
        page: appPage,
        limit: 10,
        search: appSearch.trim() || undefined,
        status: appStatusFilter || undefined,
      })
      .then((result) => {
        if (!active) return;
        setApplications(result.data);
        setAppsMeta(result.meta);
      })
      .catch((err) => {
        if (active) {
          toast.error(
            getApiErrorMessage(err, "Failed to load career applications."),
          );
        }
      })
      .finally(() => {
        if (active) setAppsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeTab, appPage, appSearch, appStatusFilter, appsReloadKey, toast]);

  function openCreatePost() {
    setEditingPost(null);
    setPostForm(EMPTY_POST_FORM);
    setPostFormError(null);
    setPostModalOpen(true);
  }

  function openEditPost(post: CareerPostRecord) {
    setEditingPost(post);
    setPostForm(toPostFormState(post));
    setPostFormError(null);
    setPostModalOpen(true);
  }

  async function handleSavePost(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!postForm.title.trim()) {
      setPostFormError("Job title is required.");
      return;
    }
    if (!postForm.experience.trim()) {
      setPostFormError("Experience is required (e.g. 0 - 3 years).");
      return;
    }
    if (!postForm.qualification.trim()) {
      setPostFormError("Qualification is required (e.g. BCA / MCA / B.Tech).");
      return;
    }

    const hasMin = postForm.salaryMin.trim() !== "";
    const hasMax = postForm.salaryMax.trim() !== "";
    if (hasMin !== hasMax) {
      setPostFormError("Provide both minimum and maximum salary, or leave both empty.");
      return;
    }
    let salary: { min: number; max: number } | undefined;
    if (hasMin && hasMax) {
      const min = Number(postForm.salaryMin);
      const max = Number(postForm.salaryMax);
      if (Number.isNaN(min) || Number.isNaN(max) || max <= min) {
        setPostFormError("Maximum salary must be greater than minimum salary.");
        return;
      }
      salary = { min, max };
    }

    const payload: CareerPostPayload = {
      title: postForm.title.trim(),
      employmentType: postForm.employmentType,
      experience: postForm.experience.trim(),
      qualification: postForm.qualification.trim(),
      location: postForm.location.trim() || undefined,
      salary,
      description: postForm.description.trim() || undefined,
      requirements: postForm.requirements
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      responsibilities: postForm.responsibilities
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      lastDate: postForm.lastDate || undefined,
    };

    setSavingPost(true);
    setPostFormError(null);
    try {
      if (editingPost) {
        await careersService.updatePost(getRecordId(editingPost), payload);
        toast.success("Career post updated.");
      } else {
        await careersService.createPost(payload);
        toast.success("Career post created.");
      }
      setPostModalOpen(false);
      await loadPosts();
    } catch (err) {
      setPostFormError(getApiErrorMessage(err, "Unable to save career post."));
    } finally {
      setSavingPost(false);
    }
  }

  async function handlePostStatusChange(
    post: CareerPostRecord,
    status: CareerStatus,
  ) {
    try {
      await careersService.updatePost(getRecordId(post), { status });
      toast.success(`Post marked as ${formatLabel(status)}.`);
      loadPosts();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to update post status."));
    }
  }

  async function handleDeletePost() {
    if (!deletePostTarget) return;
    setDeletingPost(true);
    try {
      await careersService.removePost(getRecordId(deletePostTarget));
      toast.success("Career post deleted.");
      setDeletePostTarget(null);
      await loadPosts();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete career post."));
    } finally {
      setDeletingPost(false);
    }
  }

  async function handleAppStatusChange(
    app: CareerApplicationRecord,
    status: CareerApplicationStatus,
  ) {
    try {
      await careersService.updateApplication(getRecordId(app), { status });
      toast.success(`Application status updated to ${formatLabel(status)}.`);
      setSelectedApp((prev) =>
        prev && getRecordId(prev) === getRecordId(app)
          ? { ...prev, status }
          : prev,
      );
      await loadApplications();
    } catch (err) {
      toast.error(
        getApiErrorMessage(err, "Failed to update application status."),
      );
    }
  }

  async function handleDeleteApp() {
    if (!deleteAppTarget) return;
    setDeletingApp(true);
    try {
      await careersService.removeApplication(getRecordId(deleteAppTarget));
      toast.success("Application deleted.");
      setDeleteAppTarget(null);
      setSelectedApp(null);
      await loadApplications();
    } catch (err) {
      toast.error(getApiErrorMessage(err, "Failed to delete application."));
    } finally {
      setDeletingApp(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-secondary">Careers</h2>
          <p className="text-sm text-text-muted">
            Publish job openings and track applicant review stages.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              activeTab === "posts" ? loadPosts() : loadApplications()
            }
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-border bg-white px-3 py-2 text-xs font-semibold text-secondary hover:bg-surface"
          >
            <RefreshIcon className="h-3.5 w-3.5" />
            Refresh
          </button>
          {activeTab === "posts" ? (
            <button
              type="button"
              onClick={openCreatePost}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white hover:bg-primary-hover"
            >
              <PlusIcon className="h-4 w-4" />
              New Job Post
            </button>
          ) : null}
        </div>
      </div>

      {/* Tabs */}
      <div className="inline-flex rounded-lg border border-border bg-white p-1">
        <button
          type="button"
          onClick={() => setActiveTab("posts")}
          className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
            activeTab === "posts"
              ? "bg-primary text-white"
              : "text-text-muted hover:text-secondary"
          }`}
        >
          Job Posts ({postsMeta.total})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("applications")}
          className={`cursor-pointer rounded-md px-4 py-1.5 text-xs font-semibold transition-colors ${
            activeTab === "applications"
              ? "bg-primary text-white"
              : "text-text-muted hover:text-secondary"
          }`}
        >
          Applications
        </button>
      </div>

      {activeTab === "posts" ? (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
            <div className="relative min-w-[220px] flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
              <input
                type="search"
                value={postSearch}
                onChange={(e) => {
                  setPostSearch(e.target.value);
                  setPostPage(1);
                }}
                placeholder="Search job posts..."
                className={`${INPUT_CLASS} pl-9`}
              />
            </div>
            <select
              aria-label="Filter posts by status"
              value={postStatusFilter}
              onChange={(e) => {
                setPostStatusFilter(e.target.value as CareerStatus | "");
                setPostPage(1);
              }}
              className={`${INPUT_CLASS} w-auto min-w-[140px]`}
            >
              <option value="">All statuses</option>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="closed">Closed</option>
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Experience</th>
                  <th className="px-4 py-3">Location</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {postsLoading ? (
                  <LoadingRows cols={6} />
                ) : posts.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState
                        title="No career posts found"
                        description="Create a job post to publish openings on the Careers page."
                      />
                    </td>
                  </tr>
                ) : (
                  posts.map((post) => (
                    <tr
                      key={getRecordId(post)}
                      className="hover:bg-surface/50"
                    >
                      <td className="px-4 py-3">
                        <p className="font-semibold text-secondary">
                          {post.title}
                        </p>
                        <p className="text-xs text-text-muted">{post.slug}</p>
                      </td>
                      <td className="px-4 py-3">
                        {post.employmentType ? (
                          <StatusBadge value={post.employmentType} />
                        ) : (
                          <span className="text-xs text-text-muted">—</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-xs text-secondary">
                        <p className="font-medium">{post.experience}</p>
                        {post.qualification ? (
                          <p className="truncate text-[11px] text-text-muted">
                            {post.qualification}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 text-xs text-text-muted">
                        {post.location || "—"}
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Change status for ${post.title}`}
                          value={post.status}
                          onChange={(e) =>
                            handlePostStatusChange(
                              post,
                              e.target.value as CareerStatus,
                            )
                          }
                          className="cursor-pointer rounded-md border border-border bg-white px-2.5 py-1 text-xs font-semibold text-secondary transition-colors focus:border-primary focus:outline-none"
                        >
                          <option value="draft">Draft</option>
                          <option value="published">Published</option>
                          <option value="closed">Closed</option>
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => openEditPost(post)}
                            aria-label={`Edit ${post.title}`}
                            className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-primary-tint hover:text-primary"
                          >
                            <EditIcon className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeletePostTarget(post)}
                            aria-label={`Delete ${post.title}`}
                            className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-rose-50 hover:text-rose-600"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <Pagination meta={postsMeta} onPageChange={setPostPage} />
        </div>
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-white">
          <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
            <div className="relative min-w-[220px] flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-text-muted" />
              <input
                type="search"
                value={appSearch}
                onChange={(e) => {
                  setAppSearch(e.target.value);
                  setAppPage(1);
                }}
                placeholder="Search applicants by name, email, or phone..."
                className={`${INPUT_CLASS} pl-9`}
              />
            </div>
            <select
              aria-label="Filter applications by status"
              value={appStatusFilter}
              onChange={(e) => {
                setAppStatusFilter(
                  e.target.value as CareerApplicationStatus | "",
                );
                setAppPage(1);
              }}
              className={`${INPUT_CLASS} w-auto min-w-[170px]`}
            >
              <option value="">All statuses</option>
              {APPLICATION_STATUSES.map((st) => (
                <option key={st} value={st}>
                  {formatLabel(st)}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px] text-left text-sm">
              <thead className="bg-surface text-[11px] font-semibold uppercase tracking-wider text-text-muted">
                <tr>
                  <th className="px-4 py-3">Applicant</th>
                  <th className="px-4 py-3">Role</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Resume</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {appsLoading ? (
                  <LoadingRows cols={6} />
                ) : applications.length === 0 ? (
                  <tr>
                    <td colSpan={6}>
                      <EmptyState
                        title="No applications received"
                        description="Applications submitted through the Careers page will appear here."
                      />
                    </td>
                  </tr>
                ) : (
                  applications.map((app) => (
                    <tr
                      key={getRecordId(app)}
                      className="hover:bg-surface/50"
                    >
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => setSelectedApp(app)}
                          className="cursor-pointer text-left font-semibold text-primary hover:underline"
                        >
                          {app.name}
                        </button>
                        {app.currentDesignation ? (
                          <p className="text-xs text-text-muted">
                            {app.currentDesignation}
                            {app.currentCompany
                              ? ` · ${app.currentCompany}`
                              : ""}
                          </p>
                        ) : null}
                      </td>
                      <td className="px-4 py-3 text-xs font-medium text-secondary">
                        {getPostTitle(app.careerPostId, posts)}
                      </td>
                      <td className="px-4 py-3 text-xs text-text-muted">
                        <p>{app.email}</p>
                        <p>{app.mobile}</p>
                      </td>
                      <td className="px-4 py-3">
                        <a
                          href={app.resumeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                        >
                          Open
                          <ExternalLinkIcon className="h-3 w-3" />
                        </a>
                      </td>
                      <td className="px-4 py-3">
                        <select
                          aria-label={`Change status for ${app.name}`}
                          value={app.status}
                          onChange={(e) =>
                            handleAppStatusChange(
                              app,
                              e.target.value as CareerApplicationStatus,
                            )
                          }
                          className="rounded-md border border-border bg-white px-2 py-1 text-xs font-medium text-secondary focus:border-primary focus:outline-none"
                        >
                          {APPLICATION_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {formatLabel(st)}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          onClick={() => setDeleteAppTarget(app)}
                          aria-label={`Delete application from ${app.name}`}
                          className="cursor-pointer rounded-md p-2 text-text-muted hover:bg-rose-50 hover:text-rose-600"
                        >
                          <TrashIcon className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
          <Pagination meta={appsMeta} onPageChange={setAppPage} />
        </div>
      )}

      {/* Post Create/Edit Modal */}
      <Modal
        open={postModalOpen}
        title={editingPost ? "Edit Career Post" : "Create Career Post"}
        onClose={() => setPostModalOpen(false)}
      >
        <form onSubmit={handleSavePost} className="space-y-4">
          {postFormError ? (
            <div
              role="alert"
              className="rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-sm text-rose-800"
            >
              {postFormError}
            </div>
          ) : null}

          <div>
            <label htmlFor="post-title" className={LABEL_CLASS}>
              Job Title *
            </label>
            <input
              id="post-title"
              required
              value={postForm.title}
              onChange={(e) =>
                setPostForm({ ...postForm, title: e.target.value })
              }
              placeholder="Full Stack Developer"
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="post-type" className={LABEL_CLASS}>
                Employment Type
              </label>
              <select
                id="post-type"
                value={postForm.employmentType}
                onChange={(e) =>
                  setPostForm({
                    ...postForm,
                    employmentType: e.target.value as EmploymentType,
                  })
                }
                className={INPUT_CLASS}
              >
                <option value="full_time">Full Time</option>
                <option value="part_time">Part Time</option>
                <option value="remote">Remote</option>
                <option value="intern">Intern</option>
              </select>
            </div>
            <div>
              <label htmlFor="post-exp" className={LABEL_CLASS}>
                Experience *
              </label>
              <input
                id="post-exp"
                type="text"
                required
                value={postForm.experience}
                onChange={(e) =>
                  setPostForm({ ...postForm, experience: e.target.value })
                }
                placeholder="e.g. 0 - 3 years"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-qualification" className={LABEL_CLASS}>
              Qualification *
            </label>
            <input
              id="post-qualification"
              type="text"
              required
              value={postForm.qualification}
              onChange={(e) =>
                setPostForm({ ...postForm, qualification: e.target.value })
              }
              placeholder="e.g. BCA / MCA / B.Tech / Any Graduate"
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label htmlFor="post-location" className={LABEL_CLASS}>
                Location
              </label>
              <input
                id="post-location"
                value={postForm.location}
                onChange={(e) =>
                  setPostForm({ ...postForm, location: e.target.value })
                }
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="post-salary-min" className={LABEL_CLASS}>
                Salary Min
              </label>
              <input
                id="post-salary-min"
                type="number"
                min={0}
                value={postForm.salaryMin}
                onChange={(e) =>
                  setPostForm({ ...postForm, salaryMin: e.target.value })
                }
                placeholder="25000"
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="post-salary-max" className={LABEL_CLASS}>
                Salary Max
              </label>
              <input
                id="post-salary-max"
                type="number"
                min={0}
                value={postForm.salaryMax}
                onChange={(e) =>
                  setPostForm({ ...postForm, salaryMax: e.target.value })
                }
                placeholder="45000"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div>
            <label htmlFor="post-lastdate" className={LABEL_CLASS}>
              Application Deadline
            </label>
            <input
              id="post-lastdate"
              type="date"
              value={postForm.lastDate}
              onChange={(e) =>
                setPostForm({ ...postForm, lastDate: e.target.value })
              }
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="post-desc" className={LABEL_CLASS}>
              Description
            </label>
            <textarea
              id="post-desc"
              rows={3}
              value={postForm.description}
              onChange={(e) =>
                setPostForm({ ...postForm, description: e.target.value })
              }
              className={INPUT_CLASS}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="post-reqs" className={LABEL_CLASS}>
                Requirements (one per line)
              </label>
              <textarea
                id="post-reqs"
                rows={4}
                value={postForm.requirements}
                onChange={(e) =>
                  setPostForm({ ...postForm, requirements: e.target.value })
                }
                placeholder={"TypeScript\nNext.js\nNestJS"}
                className={INPUT_CLASS}
              />
            </div>
            <div>
              <label htmlFor="post-resps" className={LABEL_CLASS}>
                Responsibilities (one per line)
              </label>
              <textarea
                id="post-resps"
                rows={4}
                value={postForm.responsibilities}
                onChange={(e) =>
                  setPostForm({
                    ...postForm,
                    responsibilities: e.target.value,
                  })
                }
                placeholder={"Build REST APIs\nMaintain frontend UI"}
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-border pt-4">
            <button
              type="button"
              onClick={() => setPostModalOpen(false)}
              className="cursor-pointer rounded-md border border-border bg-white px-4 py-2 text-sm font-semibold text-secondary hover:bg-surface"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={savingPost}
              className="cursor-pointer rounded-md bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-hover disabled:opacity-60"
            >
              {savingPost
                ? "Saving..."
                : editingPost
                  ? "Save Changes"
                  : "Create Post"}
            </button>
          </div>
        </form>
      </Modal>

      {/* Application Detail Modal */}
      <Modal
        open={Boolean(selectedApp)}
        title={selectedApp?.name ?? "Application"}
        description={
          selectedApp ? getPostTitle(selectedApp.careerPostId, posts) : undefined
        }
        onClose={() => setSelectedApp(null)}
      >
        {selectedApp ? (
          <div className="space-y-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StatusBadge value={selectedApp.status} />
              <a
                href={selectedApp.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-white hover:bg-primary-hover"
              >
                View Resume
                <ExternalLinkIcon className="h-3.5 w-3.5" />
              </a>
            </div>
            <dl className="grid grid-cols-1 gap-3 rounded-lg border border-border bg-surface p-4 text-xs sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-text-muted">Email</dt>
                <dd className="text-secondary">{selectedApp.email}</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-muted">Mobile</dt>
                <dd className="text-secondary">{selectedApp.mobile}</dd>
              </div>
              <div>
                <dt className="font-semibold text-text-muted">Experience</dt>
                <dd className="text-secondary">
                  {selectedApp.experience ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-text-muted">Notice Period</dt>
                <dd className="text-secondary">
                  {selectedApp.noticePeriod || "—"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-text-muted">
                  Expected Salary
                </dt>
                <dd className="text-secondary">
                  {selectedApp.expectedSalary || "—"}
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-text-muted">
                  Current Company
                </dt>
                <dd className="text-secondary">
                  {selectedApp.currentCompany || "—"}
                </dd>
              </div>
            </dl>
            {selectedApp.coverLetter ? (
              <div>
                <p className={LABEL_CLASS}>Cover Letter</p>
                <p className="whitespace-pre-wrap rounded-lg border border-border p-3 text-xs leading-relaxed text-secondary">
                  {selectedApp.coverLetter}
                </p>
              </div>
            ) : null}
          </div>
        ) : null}
      </Modal>

      <ConfirmDialog
        open={Boolean(deletePostTarget)}
        title="Delete Career Post"
        message={`Delete "${deletePostTarget?.title ?? ""}"? This cannot be undone.`}
        loading={deletingPost}
        onConfirm={handleDeletePost}
        onCancel={() => setDeletePostTarget(null)}
      />

      <ConfirmDialog
        open={Boolean(deleteAppTarget)}
        title="Delete Application"
        message={`Delete application from "${deleteAppTarget?.name ?? ""}"?`}
        loading={deletingApp}
        onConfirm={handleDeleteApp}
        onCancel={() => setDeleteAppTarget(null)}
      />
    </div>
  );
}
