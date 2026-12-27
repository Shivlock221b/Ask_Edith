// Prefer the explicit launch domain. Local and Vercel previews also work before DNS setup.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const origin = new URL(process.env.SITE_URL || (host ? "https://" + host : "http://localhost:3000"));
