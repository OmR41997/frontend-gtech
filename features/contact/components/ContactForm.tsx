"use client";

import { useState, type FormEvent } from "react";
import { SITE_INFO } from "@/constants/site";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  address: string;
  message: string;
}

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  phone: "",
  address: "",
  message: "",
};

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.name.trim() || !values.email.trim() || !values.address.trim()) {
      setError("Please fill in your Name, Email, and Address.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubmitted(true);
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setError(null);
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-2xl border-l-4 border-brand-blue bg-white p-6 shadow-md"
      >
        <h4 className="text-lg font-bold text-brand-blue">
          Thank you, {values.name}!
        </h4>
        <p className="mt-2 text-sm text-neutral-700">
          Your inquiry has been validated on this page. Because no backend mail
          endpoint is connected yet, please also reach us directly at{" "}
          <a
            href={`mailto:${SITE_INFO.primaryEmail}`}
            className="font-semibold text-brand-blue hover:underline"
          >
            {SITE_INFO.primaryEmail}
          </a>{" "}
          or call{" "}
          <a
            href={SITE_INFO.primaryPhoneHref}
            className="font-semibold text-brand-blue hover:underline"
          >
            {SITE_INFO.primaryPhone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 cursor-pointer bg-brand-orange px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white hover:bg-brand-orange-hover"
        >
          Send Another Inquiry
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
            htmlFor="contact-name"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Name <span className="text-brand-orange">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder="Enter Name"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Email <span className="text-brand-orange">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="Enter Email"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="Enter Phone"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-address"
            className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
          >
            Address <span className="text-brand-orange">*</span>
          </label>
          <input
            id="contact-address"
            name="address"
            type="text"
            required
            value={values.address}
            onChange={(e) => setValues({ ...values, address: e.target.value })}
            placeholder="Enter Address"
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-brand-navy transition-colors focus:border-brand-blue focus:ring-2 focus:ring-brand-blue/15 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1 block text-xs font-semibold uppercase tracking-wide text-neutral-700"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Enter Message"
          className="w-full border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-neutral-900 focus:border-brand-blue focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          className="cursor-pointer rounded-full bg-gradient-to-r from-brand-navy to-brand-blue px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all hover:from-brand-orange hover:to-brand-orange-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue sm:text-[13px]"
        >
          Send Your Message
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors hover:border-brand-navy hover:text-brand-navy sm:text-[13px]"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
