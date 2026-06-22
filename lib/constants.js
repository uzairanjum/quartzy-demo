// Options for the lead form dropdowns.

export const INDUSTRIES = [
  "Academic / University Research",
  "Biotechnology",
  "Pharmaceuticals",
  "Hospital / Clinical Lab",
  "Government / National Lab",
  "Agriculture / Food Science",
  "Chemicals / Materials",
  "Medical Devices / Diagnostics",
  "Environmental Science",
  "Other",
];

export const COUNTRIES = [
  "United States",
  "Canada",
  "United Kingdom",
  "Germany",
  "France",
  "Netherlands",
  "Switzerland",
  "Sweden",
  "Ireland",
  "Spain",
  "Italy",
  "Australia",
  "New Zealand",
  "Japan",
  "Singapore",
  "India",
  "China",
  "South Korea",
  "Brazil",
  "Mexico",
  "United Arab Emirates",
  "Israel",
  "South Africa",
  "Other",
];

// Shared email validation used on the client and the server.
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value) {
  return EMAIL_RE.test(String(value || "").trim());
}

export function isEduEmail(value) {
  const email = String(value || "").trim().toLowerCase();
  // Match .edu and country-coded academic domains (.edu.<cc>, .ac.<cc>)
  return /\.edu(\.[a-z]{2})?$|\.ac\.[a-z]{2}$/.test(email);
}
