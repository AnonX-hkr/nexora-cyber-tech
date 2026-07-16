/* Single source of truth for the canonical site URL. Set
   NEXT_PUBLIC_SITE_URL in the deployment environment (e.g. on Vercel) —
   the fallback is only for local development. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ??
  "http://localhost:3000";

export const SITE_NAME = "Nexora";
