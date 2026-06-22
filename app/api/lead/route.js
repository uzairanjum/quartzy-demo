import { NextResponse } from "next/server";
import { isEduEmail, isValidEmail } from "@/lib/constants";

const SITEVERIFY = "https://www.google.com/recaptcha/api/siteverify";

async function verifyRecaptcha(token) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;

  // Dev convenience: no secret configured -> skip verification.
  if (!secret) {
    console.warn(
      "[lead] RECAPTCHA_SECRET_KEY not set — skipping reCAPTCHA verification (dev only)."
    );
    return { ok: true, skipped: true };
  }

  if (!token) return { ok: false, reason: "Missing reCAPTCHA token." };

  const minScore = Number(process.env.RECAPTCHA_MIN_SCORE ?? "0.5");
  const params = new URLSearchParams({ secret, response: token });

  const res = await fetch(SITEVERIFY, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: params,
  });
  const data = await res.json();

  if (!data.success) return { ok: false, reason: "reCAPTCHA failed." };
  if (typeof data.score === "number" && data.score < minScore) {
    return { ok: false, reason: "reCAPTCHA score too low." };
  }
  return { ok: true, score: data.score };
}

function buildCalendlyUrl(base, lead) {
  const url = new URL(base);
  const name = `${lead.firstName} ${lead.lastName}`.trim();
  if (name) url.searchParams.set("name", name);
  if (lead.email) url.searchParams.set("email", lead.email);
  // Calendly invitee custom questions map to a1, a2, a3, ...
  if (lead.organization) url.searchParams.set("a1", lead.organization);
  if (lead.industry) url.searchParams.set("a2", lead.industry);
  if (lead.country) url.searchParams.set("a3", lead.country);
  return url.toString();
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const email = String(body.email || "").trim();
  if (!isValidEmail(email)) {
    return NextResponse.json(
      { error: "A valid email is required." },
      { status: 400 }
    );
  }

  const recaptcha = await verifyRecaptcha(body.recaptchaToken);
  if (!recaptcha.ok) {
    return NextResponse.json(
      { error: recaptcha.reason || "Verification failed." },
      { status: 403 }
    );
  }

  // .edu fast path -> institution SSO. Only the email is required.
  if (isEduEmail(email)) {
    const eduUrl =
      process.env.EDU_SSO_REDIRECT_URL ||
      "https://login.stanford.edu/idp/profile/SAML2/Redirect/SSO?execution=e1s2";
    console.log("[lead] .edu submission:", email);
    return NextResponse.json({ redirectUrl: eduUrl });
  }

  // Everyone else must supply the full detail set.
  const required = [
    "firstName",
    "lastName",
    "organization",
    "industry",
    "country",
  ];
  const lead = { email };
  for (const key of required) {
    const value = String(body[key] || "").trim();
    if (!value) {
      return NextResponse.json(
        { error: `Missing required field: ${key}.` },
        { status: 400 }
      );
    }
    lead[key] = value;
  }

  const calendlyBase =
    process.env.CALENDLY_URL ||
    "https://calendly.com/rajpoot-waryah/book-a-meeting";
  const redirectUrl = buildCalendlyUrl(calendlyBase, lead);

  console.log("[lead] standard submission:", email, lead.organization);
  return NextResponse.json({ redirectUrl });
}
