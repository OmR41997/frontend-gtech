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

const INPUT_CLASS =
  "w-full rounded-md border border-border bg-white px-3.5 py-2.5 text-sm text-secondary placeholder:text-text-muted/70 transition-colors focus:border-primary focus:ring-2 focus:ring-primary/15 focus:outline-none";

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!values.name.trim() || !values.email.trim()) {
      setError("Please enter your Name and Email address.");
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
        className="rounded-md border border-border border-l-4 border-l-primary bg-primary-tint/50 p-5"
      >
        <h3 className="text-base font-bold text-secondary">
          Thank you, {values.name}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          Your inquiry details have been validated. Because no backend mail
          endpoint is connected yet, please also email{" "}
          <a
            href={`mailto:${SITE_INFO.primaryEmail}`}
            className="font-semibold text-primary hover:underline"
          >
            {SITE_INFO.primaryEmail}
          </a>{" "}
          or call{" "}
          <a
            href={SITE_INFO.primaryPhoneHref}
            className="font-semibold text-primary hover:underline"
          >
            {SITE_INFO.primaryPhone}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-4 cursor-pointer rounded-md bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-1 flex-col space-y-4">
      {error ? (
        <div
          role="alert"
          className="rounded-md border border-accent/25 border-l-4 border-l-accent bg-accent-tint px-4 py-3 text-sm font-medium text-secondary"
        >
          {error}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-text-muted"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={values.name}
            onChange={(e) => setValues({ ...values, name: e.target.value })}
            placeholder="Your full name"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-text-muted"
          >
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={values.email}
            onChange={(e) => setValues({ ...values, email: e.target.value })}
            placeholder="you@example.com"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-text-muted"
          >
            Phone
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => setValues({ ...values, phone: e.target.value })}
            placeholder="+91"
            className={INPUT_CLASS}
          />
        </div>

        <div>
          <label
            htmlFor="contact-address"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-text-muted"
          >
            City / Address{" "}
            <span className="font-normal normal-case tracking-normal text-text-muted/75">
              (optional)
            </span>
          </label>
          <input
            id="contact-address"
            name="address"
            type="text"
            autoComplete="street-address"
            value={values.address}
            onChange={(e) => setValues({ ...values, address: e.target.value })}
            placeholder="City or office address"
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-text-muted"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          placeholder="Tell us briefly about your project or inquiry"
          className={`${INPUT_CLASS} min-h-[100px] flex-1 resize-y`}
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="cursor-pointer rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Send Your Message
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="cursor-pointer rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-secondary hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
