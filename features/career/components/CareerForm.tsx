"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { careersService } from "@/features/admin/services/careers.service";
import type { CareerPostRecord } from "@/features/admin/types/admin.types";
import { getApiErrorMessage } from "@/services/api-error";
import {
  MAX_PHONE_LENGTH,
  normalizePhoneAuto,
  PHONE_VALIDATION_MESSAGE,
  sanitizePhoneInput,
} from "@/utils/phone";

export function CareerForm() {
  const [livePosts, setLivePosts] = useState<CareerPostRecord[]>([]);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeUrl, setResumeUrl] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const detectedPhone = useMemo(() => normalizePhoneAuto(phone), [phone]);

  useEffect(() => {
    let active = true;
    careersService
      .listPublicPosts({ limit: 50 })
      .then((res) => {
        if (active) setLivePosts(res.data);
      })
      .catch(() => {
        if (active) setLivePosts([]);
      })
      .finally(() => {
        if (active) setLoadingPosts(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !resumeUrl.trim() || !role) {
      setError(
        "Please fill in your Name, Email, Phone, Resume URL, and the role you are applying for.",
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!detectedPhone.isValid) {
      setError(PHONE_VALIDATION_MESSAGE);
      return;
    }

    const matchedPost = livePosts.find((p) => (p._id || p.id) === role);
    if (!matchedPost?._id) {
      setError("Please select a valid open position.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const created = await careersService.submitApplication({
        careerPostId: matchedPost._id,
        name: name.trim(),
        email: email.trim(),
        mobile: detectedPhone.e164,
        resumeUrl: resumeUrl.trim(),
        coverLetter: message.trim() || undefined,
      });
      setSubmittedRef(created?.id || "submitted");
      setName("");
      setEmail("");
      setPhone("");
      setResumeUrl("");
      setRole("");
      setMessage("");
    } catch (err) {
      setError(
        getApiErrorMessage(err, "Unable to submit your application right now."),
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-2xl border-l-4 border-brand-blue bg-white p-6 shadow-md"
      >
        <h3 className="text-lg font-bold text-brand-blue">
          Application submitted successfully!
        </h3>
        <p className="mt-2 text-sm text-neutral-700">
          Thank you for applying. Your application reference ID is{" "}
          <span className="font-mono font-semibold text-brand-navy">
            {submittedRef}
          </span>
          . Our HR team will review your profile and reach out soon.
        </p>
        <button
          type="button"
          onClick={() => setSubmittedRef(null)}
          className="mt-4 cursor-pointer rounded-md bg-primary px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover"
        >
          Apply for Another Role
        </button>
      </div>
    );
  }

  const noRolesAvailable = !loadingPosts && livePosts.length === 0;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {error ? (
        <div
          role="alert"
          className="border-l-4 border-brand-orange bg-orange-50 px-4 py-3 text-sm text-neutral-900"
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="career-name"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="career-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter Name"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="career-email"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Email <span className="text-brand-orange">*</span>
          </label>
          <input
            id="career-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter Email"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="career-phone"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Phone <span className="text-brand-orange">*</span>
          </label>
          <div className="relative">
            <input
              id="career-phone"
              type="tel"
              inputMode="tel"
              required
              maxLength={MAX_PHONE_LENGTH}
              value={phone}
              onChange={(e) => setPhone(sanitizePhoneInput(e.target.value))}
              placeholder="9303707049"
              className={`w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none ${detectedPhone.country ? "pr-20" : ""}`}
            />
            {detectedPhone.country ? (
              <span
                aria-label={`Detected country ${detectedPhone.country.country}`}
                className="pointer-events-none absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full bg-primary-tint px-2 py-0.5 text-[10px] font-semibold text-primary"
              >
                {detectedPhone.country.label} +{detectedPhone.country.code}
              </span>
            ) : null}
          </div>
          <p className="mt-1 text-[11px] text-slate-500">
            {detectedPhone.country && detectedPhone.isValid ? (
              <>
                Detected:{" "}
                <span className="font-semibold text-brand-navy">
                  {detectedPhone.country.country}
                </span>{" "}
                <span className="font-mono">({detectedPhone.e164})</span>
              </>
            ) : (
              "Country code is auto-detected (defaults to India +91)."
            )}
          </p>
        </div>

        <div>
          <label
            htmlFor="career-role"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Applying For <span className="text-brand-orange">*</span>
          </label>
          <select
            id="career-role"
            required
            disabled={loadingPosts || noRolesAvailable}
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none disabled:bg-slate-50 disabled:text-slate-400"
          >
            <option value="">
              {loadingPosts
                ? "Loading open positions..."
                : noRolesAvailable
                  ? "No open positions available"
                  : "- Select Your Post -"}
            </option>
            {livePosts.map((post) => (
              <option key={post._id || post.id} value={post._id || post.id}>
                {post.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="career-resume-url"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
        >
          Resume URL <span className="text-brand-orange">*</span>
        </label>
        <input
          id="career-resume-url"
          type="url"
          required
          value={resumeUrl}
          onChange={(e) => setResumeUrl(e.target.value)}
          placeholder="https://drive.google.com/..."
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="career-message"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
        >
          Message / Cover Letter
        </label>
        <textarea
          id="career-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly about your experience"
          className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting || noRolesAvailable}
        className="cursor-pointer rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-65"
      >
        {submitting ? "Submitting..." : "Submit Application"}
      </button>
    </form>
  );
}
