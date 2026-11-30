// TODO: set NEXT_PUBLIC_WA_NUMBER in .env.local (country code, digits only,
// e.g. 62812xxxxxxx). No phone number is hard-coded in the codebase.
const waNumber = (process.env.NEXT_PUBLIC_WA_NUMBER ?? "").trim();

export const SITE = {
  name: "Inside Code",
  domain: "insidecode.id",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://insidecode.id",
  email: "hello@insidecode.id",
  whatsappNumber: waNumber,
  // Displayed verbatim; when unset the UI shows the env var name as a TODO hint.
  whatsappDisplay: waNumber,
  location: "Semarang, Indonesia",
  github: "https://github.com/insidecode-id",
  instagram: "https://instagram.com/insidecode.id",
} as const;

export function getWhatsAppLink(message?: string): string {
  const digits = SITE.whatsappNumber.replace(/\D/g, "");
  const base = `https://wa.me/${digits}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

// In production the browser calls the same-origin `/api/*` path, which the
// top-level Vercel rewrite forwards to the private `server` service.
// Only set NEXT_PUBLIC_API_URL for local development against a separate API.
const localApiUrl =
  process.env.NODE_ENV === "development" ? "http://localhost:5000" : "";

export const PUBLIC_API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? localApiUrl
).replace(/\/+$/, "");
