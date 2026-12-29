"use client";

import { useEffect, useState } from "react";
import { SITE_INFO } from "@/constants/site";
import { careersService } from "@/features/admin/services/careers.service";
import type { CareerPostRecord } from "@/features/admin/types/admin.types";
import { getApiErrorMessage } from "@/services/api-error";

export function LiveCareerOpenings() {
  const [posts, setPosts] = useState<CareerPostRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;
    careersService
      .listPublicPosts({ limit: 50 })
      .then((res) => {
        if (!active) return;
        setPosts(res.data);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(
          getApiErrorMessage(err, "Unable to load open positions from the server."),
        );
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [reloadKey]);

  if (loading) {
    return (
      <div className="mt-5 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="h-36 animate-pulse rounded-xl border border-slate-200/80 bg-surface-light/80 p-4"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div
        role="alert"
        className="mt-5 flex flex-1 flex-col items-center justify-center rounded-xl border border-rose-200 bg-rose-50/70 p-6 text-center"
      >
        <p className="text-sm font-semibold text-rose-800">{error}</p>
        <button
          type="button"
          onClick={() => {
            setLoading(true);
            setError(null);
            setReloadKey((k) => k + 1);
          }}
          className="mt-3 cursor-pointer rounded-md bg-primary px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Retry
        </button>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="mt-5 flex flex-1 flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-surface-light/60 p-8 text-center">
        <h3 className="text-sm font-bold text-brand-navy">
          No open positions right now
        </h3>
        <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-slate-600">
          We currently have no published job openings. Check back soon or email
          your resume to{" "}
          <a
            href={`mailto:${SITE_INFO.primaryEmail}`}
            className="font-semibold text-brand-blue hover:underline"
          >
            {SITE_INFO.primaryEmail}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <ul className="mt-5 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
      {posts.map((job) => (
        <li
          key={job._id || job.id}
          className="flex h-full flex-col rounded-xl border border-slate-200/80 border-l-4 border-l-brand-blue bg-surface-light/70 p-4 transition-all duration-200 hover:border-brand-blue/40 hover:bg-white hover:shadow-md"
        >
          <h3 className="text-[15px] font-extrabold text-brand-blue">
            {job.title}
          </h3>
          <dl className="mt-2.5 space-y-1.5 text-xs leading-relaxed text-slate-700">
            {job.requirements && job.requirements.length > 0 ? (
              <div>
                <dt className="font-bold text-brand-navy">Skills:</dt>
                <dd>{job.requirements.join(", ")}</dd>
              </div>
            ) : null}
            <div>
              <dt className="inline font-bold text-brand-navy">
                Experience:{" "}
              </dt>
              <dd className="inline">{job.experience}</dd>
            </div>
            <div>
              <dt className="inline font-bold text-brand-navy">
                Qualification:{" "}
              </dt>
              <dd className="inline">{job.qualification}</dd>
            </div>
            {job.location ? (
              <div>
                <dt className="inline font-bold text-brand-navy">
                  Location:{" "}
                </dt>
                <dd className="inline">{job.location}</dd>
              </div>
            ) : null}
          </dl>
        </li>
      ))}
    </ul>
  );
}
