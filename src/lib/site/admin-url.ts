/**
 * Public base URL for the admin Next app (Vercel project with root directory `dashboard`).
 * Example: https://admin.baba.ge — no trailing slash.
 */
export function adminSiteBaseUrl(): string {
  const raw = process.env.NEXT_PUBLIC_ADMIN_URL?.trim();
  if (!raw) return "";
  return raw.replace(/\/$/, "");
}
