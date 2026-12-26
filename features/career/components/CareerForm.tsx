"use client";

import { useState, type FormEvent } from "react";
import { JOB_OPENINGS } from "@/constants/pages";
import { SITE_INFO } from "@/constants/site";

export function CareerForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !role) {
      setError("Please fill in your Name, Email, and the role you are applying for.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border-l-4 border-brand-blue bg-white p-6 shadow-md"
      >
        <h3 className="text-lg font-bold text-brand-blue">
          Application details captured for {role}
        </h3>
        <p className="mt-2 text-sm text-neutral-700">
          Thank you, {name}. Since no backend upload service is connected yet,
          please email your resume{fileName ? ` (${fileName})` : ""} directly to{" "}
          <a
            href={`mailto:${SITE_INFO.primaryEmail}`}
            className="font-semibold text-brand-blue hover:underline"
          >
            {SITE_INFO.primaryEmail}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 cursor-pointer bg-brand-orange px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-brand-orange-hover"
        >
          Apply for Another Role
        </button>
      </div>
    );
  }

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
            Phone
          </label>
          <input
            id="career-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Enter Phone"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="career-address"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Address
          </label>
          <input
            id="career-address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter Address"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="career-cv"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Upload your CV / Resume
          </label>
          <input
            id="career-cv"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs text-slate-700 file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-brand-blue file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-brand-blue-deep"
          />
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
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          >
            <option value="">- Select Your Post -</option>
            {JOB_OPENINGS.map((job) => (
              <option key={job.id} value={job.title}>
                {job.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="career-message"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
        >
          Message
        </label>
        <textarea
          id="career-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us briefly about your experience"
          className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-blue focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="cursor-pointer rounded-full bg-gradient-to-r from-brand-navy to-brand-blue px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:from-brand-orange hover:to-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:text-[13px]"
      >
        Submit Application
      </button>
    </form>
  );
}
