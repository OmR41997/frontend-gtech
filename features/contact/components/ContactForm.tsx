"use client";

import { useMemo, useState, type FormEvent } from "react";
import { SITE_INFO } from "@/constants/site";
import { inquiriesService } from "@/features/admin/services/inquiries.service";
import { getApiErrorMessage } from "@/services/api-error";
import {
  MAX_PHONE_LENGTH,
  normalizePhoneAuto,
  PHONE_VALIDATION_MESSAGE,
  sanitizePhoneInput,
} from "@/utils/phone";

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
  const [submitting, setSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const detectedPhone = useMemo(
    () => normalizePhoneAuto(values.phone),
    [values.phone],
  );

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      !values.name.trim() ||
      !values.email.trim() ||
      !values.address.trim() ||
      !values.message.trim()
    ) {
      setError("Please fill in your Name, Email, City/Address, and Message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    const rawPhone = values.phone.trim();
    if (!rawPhone) {
      setError("Please enter your phone number.");
      return;
    }
    if (!detectedPhone.isValid) {
      setError(PHONE_VALIDATION_MESSAGE);
      return;
    }

    setError(null);
    setSubmitting(true);
    try {
      const created = await inquiriesService.submitPublic({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: detectedPhone.e164,
        address: values.address.trim(),
        message: values.message.trim(),
      });
      setSubmittedRef(created?.id || "submitted");
    } catch (err) {
      setError(
        getApiErrorMessage(
          err,
          "Unable to send your inquiry right now. Please try again or email us directly.",
        ),
      );
    } finally {
      setSubmitting(false);
    }
  }

  function handleReset() {
    setValues(INITIAL_VALUES);
    setError(null);
    setSubmittedRef(null);
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-md border border-border border-l-4 border-l-primary bg-primary-tint/50 p-5"
      >
        <h3 className="text-base font-bold text-secondary">
          Thank you, {values.name}.
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-text-muted">
          Your inquiry has been received (Reference:{" "}
          <span className="font-mono font-semibold text-secondary">
            {submittedRef}
          </span>
          ). Our team will get back to you shortly. For urgent help, call{" "}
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
            Phone <span className="text-accent">*</span>
          </label>
          <div className="relative">
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              required
              maxLength={MAX_PHONE_LENGTH}
              autoComplete="tel"
              value={values.phone}
              onChange={(e) =>
                setValues({
                  ...values,
                  phone: sanitizePhoneInput(e.target.value),
                })
              }
              placeholder="9303707049"
              className={`${INPUT_CLASS} ${detectedPhone.country ? "pr-20" : ""}`}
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
          <p className="mt-1 text-[11px] text-text-muted">
            {detectedPhone.country && detectedPhone.isValid ? (
              <>
                Detected: <span className="font-semibold text-secondary">{detectedPhone.country.country}</span>{" "}
                <span className="font-mono">({detectedPhone.e164})</span>
              </>
            ) : (
              "Country code is auto-detected (defaults to India +91)."
            )}
          </p>
        </div>

        <div>
          <label
            htmlFor="contact-address"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.06em] text-text-muted"
          >
            City / Address <span className="text-accent">*</span>
          </label>
          <input
            id="contact-address"
            name="address"
            type="text"
            required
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
          Message <span className="text-accent">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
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
          disabled={submitting}
          className="cursor-pointer rounded-md bg-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-65"
        >
          {submitting ? "Sending..." : "Send Your Message"}
        </button>
        <button
          type="button"
          onClick={handleReset}
          disabled={submitting}
          className="cursor-pointer rounded-md border border-border bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-secondary hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
        >
          Reset
        </button>
      </div>
    </form>
  );
}
