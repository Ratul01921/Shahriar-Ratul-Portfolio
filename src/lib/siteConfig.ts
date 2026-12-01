export const PRODUCTION_SITE_URL = "https://shahriar-ratul-portfolio.vercel.app";

export function resolveSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  const isProd = process.env.NODE_ENV === "production";

  if (envUrl && (!isProd || !envUrl.includes("localhost"))) {
    return envUrl;
  }

  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return isProd ? PRODUCTION_SITE_URL : "http://localhost:3000";
}
