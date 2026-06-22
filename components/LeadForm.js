"use client";

import { useCallback, useMemo, useState } from "react";
import { useGoogleReCaptcha } from "react-google-recaptcha-v3";
import { COUNTRIES, INDUSTRIES, isEduEmail, isValidEmail } from "@/lib/constants";

const EMPTY = {
  email: "",
  firstName: "",
  lastName: "",
  organization: "",
  industry: "",
  country: "",
};

export default function LeadForm() {
  const { executeRecaptcha } = useGoogleReCaptcha();
  const [values, setValues] = useState(EMPTY);
  const [touched, setTouched] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");

  const emailValid = isValidEmail(values.email);
  const isEdu = emailValid && isEduEmail(values.email);
  // Reveal the extra fields only once we have a valid, non-.edu email.
  const showDetails = emailValid && !isEdu;

  const errors = useMemo(() => {
    const e = {};
    if (!values.email) e.email = "Email is required.";
    else if (!emailValid) e.email = "Enter a valid email address.";

    if (showDetails) {
      if (!values.firstName.trim()) e.firstName = "Required.";
      if (!values.lastName.trim()) e.lastName = "Required.";
      if (!values.organization.trim()) e.organization = "Required.";
      if (!values.industry) e.industry = "Select one.";
      if (!values.country) e.country = "Select one.";
    }
    return e;
  }, [values, emailValid, showDetails]);

  const canSubmit = emailValid && Object.keys(errors).length === 0 && !submitting;

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const markTouched = useCallback((name) => {
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const showError = (name) => (touched[name] || submitting) && errors[name];

  async function handleSubmit(event) {
    event.preventDefault();
    setServerError("");

    // Surface all relevant errors on a blocked submit.
    if (!canSubmit) {
      setTouched({
        email: true,
        firstName: true,
        lastName: true,
        organization: true,
        industry: true,
        country: true,
      });
      return;
    }

    setSubmitting(true);

    // Open the external tab synchronously inside the click gesture so popup
    // blockers don't kill it after the awaited fetch below. We set its URL
    // once the server responds (and close it if the request fails).
    const externalTab = window.open("about:blank", "_blank");
    if (externalTab) externalTab.opener = null;

    try {
      // Only run reCAPTCHA when a site key is configured. Without a provider,
      // the library's default `executeRecaptcha` is a truthy function that
      // throws — so isolate it in its own try/catch and degrade gracefully.
      let recaptchaToken = "";
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
      if (siteKey && executeRecaptcha) {
        try {
          recaptchaToken = await executeRecaptcha("lead");
        } catch (err) {
          console.warn("reCAPTCHA execution failed:", err);
          // Proceed without a token; the API decides whether to accept it.
        }
      }

      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, recaptchaToken }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.redirectUrl) {
        if (externalTab) externalTab.close();
        setServerError(data.error || "Something went wrong. Please try again.");
        setSubmitting(false);
        return;
      }

      // Open the destination in the new (external) tab. Fall back to a
      // same-tab redirect if the popup was blocked.
      if (externalTab) {
        externalTab.location = data.redirectUrl;
      } else {
        window.open(data.redirectUrl, "_blank", "noopener,noreferrer");
      }
      setSubmitting(false);
    } catch (err) {
      if (externalTab) externalTab.close();
      console.error("Lead submit failed:", err);
      setServerError("Network error. Please try again.");
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col">
      <h2 className="text-[24px] font-extrabold leading-tight tracking-[-0.5px] text-ink">
        Request a Demo
      </h2>
      <p className="mt-1.5 mb-5 text-[14px] leading-snug text-gray-text">
        Get a live demo and your questions answered with one of our product
        experts.
      </p>

      <Field label="Work email" required error={showError("email")}>
        <input
          type="email"
          name="email"
          autoComplete="email"
          placeholder="you@company.com"
          value={values.email}
          onChange={(e) => setField("email", e.target.value)}
          onBlur={() => markTouched("email")}
          className={inputClass(showError("email"))}
        />
      </Field>

      {showDetails && (
        <div className="field-reveal flex flex-col">
          <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-2">
            <Field label="First name" required error={showError("firstName")}>
              <input
                name="firstName"
                autoComplete="given-name"
                value={values.firstName}
                onChange={(e) => setField("firstName", e.target.value)}
                onBlur={() => markTouched("firstName")}
                className={inputClass(showError("firstName"))}
              />
            </Field>
            <Field label="Last name" required error={showError("lastName")}>
              <input
                name="lastName"
                autoComplete="family-name"
                value={values.lastName}
                onChange={(e) => setField("lastName", e.target.value)}
                onBlur={() => markTouched("lastName")}
                className={inputClass(showError("lastName"))}
              />
            </Field>
          </div>

          <Field label="Organization" required error={showError("organization")}>
            <input
              name="organization"
              autoComplete="organization"
              value={values.organization}
              onChange={(e) => setField("organization", e.target.value)}
              onBlur={() => markTouched("organization")}
              className={inputClass(showError("organization"))}
            />
          </Field>

          <Field label="Industry" required error={showError("industry")}>
            <select
              name="industry"
              value={values.industry}
              onChange={(e) => setField("industry", e.target.value)}
              onBlur={() => markTouched("industry")}
              className={selectClass(showError("industry"), values.industry)}
            >
              <option value="" disabled>
                Select an industry
              </option>
              {INDUSTRIES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Country/Region" required error={showError("country")}>
            <select
              name="country"
              value={values.country}
              onChange={(e) => setField("country", e.target.value)}
              onBlur={() => markTouched("country")}
              className={selectClass(showError("country"), values.country)}
            >
              <option value="" disabled>
                Select a country / region
              </option>
              {COUNTRIES.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </Field>
        </div>
      )}

      <p className="mb-4 mt-1 text-[13px] leading-snug text-ink">
        By continuing, you agree to our{" "}
        <a
          href="https://www.quartzy.com/terms"
          className="text-link hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Terms of Service
        </a>{" "}
        and{" "}
        <a
          href="https://www.quartzy.com/privacy"
          className="text-link hover:underline"
          target="_blank"
          rel="noreferrer"
        >
          Privacy Policy
        </a>
        .
      </p>

      {serverError && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-[13px] font-medium text-red-700">
          {serverError}
        </p>
      )}

      <div className="flex justify-center">
        <button
          type="submit"
          disabled={!canSubmit}
          className="rounded-md bg-brand px-8 py-2.5 text-[15px] font-bold text-white transition hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
        >
          {submitting ? "Submitting…" : isEdu ? "Continue with SSO" : "Submit"}
        </button>
      </div>
    </form>
  );
}

function Field({ label, required, error, children }) {
  return (
    <label className="mb-3 block">
      <span className="mb-1 block text-[13px] font-bold text-ink">
        {label}
        {required && <span className="text-brand">*</span>}
      </span>
      {children}
      {error ? (
        <span className="mt-1 block text-[12px] font-medium text-red-600">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function inputClass(hasError) {
  return [
    "w-full rounded-md border bg-field px-3.5 py-2.5 text-[14px] text-ink outline-none transition",
    "placeholder:text-gray-text/50",
    hasError
      ? "border-red-400 focus:border-red-500"
      : "border-transparent focus:border-brand focus:bg-white",
  ].join(" ");
}

function selectClass(hasError, value) {
  return [
    inputClass(hasError),
    value ? "text-ink" : "text-gray-text/60",
    "appearance-none cursor-pointer",
  ].join(" ");
}
