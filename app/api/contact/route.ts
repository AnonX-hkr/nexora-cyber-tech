import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

/* ---------- config (env only — no secrets in code) ---------- */

const RESEND_API_KEY = process.env.RESEND_API_KEY;
const CONTACT_TO_EMAIL = process.env.CONTACT_TO_EMAIL;
/* Must be a sender verified in Resend (or onboarding@resend.dev while
   testing — that sender can only deliver to the account owner's inbox). */
const CONTACT_FROM_EMAIL = process.env.CONTACT_FROM_EMAIL;

const SERVICES = new Set([
  "Cybersecurity",
  "AI Solutions",
  "Web Development",
  "Not sure yet",
]);

/* ---------- rate limiting (sliding window, per IP) ----------
   In-memory: resets on redeploy and is per-instance on serverless. Fine for
   a low-traffic marketing form; swap for Upstash/Redis if traffic grows. */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  // opportunistic cleanup so the map can't grow unbounded
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

/* ---------- validation ---------- */

type FormPayload = {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  // strip control chars/newlines so nothing can smuggle into subjects
  return value.replace(/[\r\n\t\0]/g, " ").trim().slice(0, max);
}

function validate(body: Record<string, unknown>):
  | { ok: true; data: FormPayload }
  | { ok: false; error: string } {
  const name = clean(body.name, 100);
  const email = clean(body.email, 254);
  const company = clean(body.company, 150);
  const service = clean(body.service, 50);
  const message = typeof body.message === "string"
    ? body.message.replace(/[\0]/g, "").trim().slice(0, 5000)
    : "";

  if (name.length < 2) return { ok: false, error: "Please enter your name." };
  if (!EMAIL_RE.test(email))
    return { ok: false, error: "Please enter a valid email address." };
  if (!SERVICES.has(service))
    return { ok: false, error: "Please choose a service." };
  if (message.length < 10)
    return { ok: false, error: "Please tell us a bit more about your project." };

  return { ok: true, data: { name, email, company, service, message } };
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ---------- email delivery (Resend HTTP API) ---------- */

async function sendEmail(payload: {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  html: string;
  text: string;
}): Promise<{ ok: boolean; detail?: string }> {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    return { ok: false, detail: `${res.status} ${detail.slice(0, 300)}` };
  }
  return { ok: true };
}

/* ---------- handler ---------- */

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a few minutes." },
      { status: 429 },
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  /* Honeypot: hidden field real users never fill. Pretend success so bots
     don't learn they were caught. */
  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ ok: true });
  }

  const result = validate(body);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }

  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error(
      "Contact form: missing RESEND_API_KEY / CONTACT_TO_EMAIL / CONTACT_FROM_EMAIL",
    );
    return NextResponse.json(
      { error: "The contact service is not configured yet. Please email us directly." },
      { status: 503 },
    );
  }

  const { name, email, company, service, message } = result.data;
  const safe = {
    name: escapeHtml(name),
    email: escapeHtml(email),
    company: escapeHtml(company),
    service: escapeHtml(service),
    message: escapeHtml(message).replace(/\n/g, "<br/>"),
  };

  const notification = sendEmail({
    from: CONTACT_FROM_EMAIL,
    to: [CONTACT_TO_EMAIL],
    reply_to: email,
    subject: `New consultation request — ${service} — ${name}`,
    text: [
      `Name: ${name}`,
      `Email: ${email}`,
      company && `Company: ${company}`,
      `Service: ${service}`,
      "",
      message,
    ]
      .filter(Boolean)
      .join("\n"),
    html: `
      <h2 style="margin:0 0 12px">New consultation request</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px">
        <tr><td style="padding:4px 12px 4px 0;color:#666">Name</td><td>${safe.name}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#666">Email</td><td>${safe.email}</td></tr>
        ${company ? `<tr><td style="padding:4px 12px 4px 0;color:#666">Company</td><td>${safe.company}</td></tr>` : ""}
        <tr><td style="padding:4px 12px 4px 0;color:#666">Service</td><td>${safe.service}</td></tr>
      </table>
      <p style="font-family:sans-serif;font-size:14px;white-space:pre-wrap;border-top:1px solid #eee;margin-top:12px;padding-top:12px">${safe.message}</p>
    `,
  });

  const confirmation = sendEmail({
    from: CONTACT_FROM_EMAIL,
    to: [email],
    subject: "We received your consultation request — Nexora",
    text: `Hi ${name},\n\nThanks for reaching out to Nexora about ${service}. We've received your request and will get back to you within one business day to schedule your free 30-minute consultation.\n\nYour message:\n${message}\n\n— The Nexora team`,
    html: `
      <div style="font-family:sans-serif;font-size:14px;line-height:1.6">
        <p>Hi ${safe.name},</p>
        <p>Thanks for reaching out to <strong>Nexora</strong> about <strong>${safe.service}</strong>.
        We've received your request and will get back to you within one business day
        to schedule your free 30-minute consultation.</p>
        <p style="color:#666;border-left:3px solid #22d3ee;padding-left:12px">${safe.message}</p>
        <p>— The Nexora team</p>
      </div>
    `,
  });

  const [notifResult, confirmResult] = await Promise.all([
    notification,
    confirmation,
  ]);

  /* The notification to the team is the one that matters; a failed
     confirmation copy shouldn't fail the whole submission. */
  if (!notifResult.ok) {
    console.error("Contact form: notification send failed:", notifResult.detail);
    return NextResponse.json(
      { error: "We couldn't send your message right now. Please try again or email us directly." },
      { status: 502 },
    );
  }
  if (!confirmResult.ok) {
    console.error("Contact form: confirmation send failed:", confirmResult.detail);
  }

  return NextResponse.json({ ok: true });
}
