// TODO: set NEXT_PUBLIC_WA_NUMBER in .env.local (country code, digits only,
// e.g. 62812xxxxxxx). The dummy below keeps the prototype usable until launch.
const rawWaNumber = (process.env.NEXT_PUBLIC_WA_NUMBER ?? "").replace(/\D/g, "");
// TODO: replace these dummy values with the real WhatsApp number before launch.
const WA_FALLBACK = "6281234567890";
const WA_FALLBACK_DISPLAY = "+62 812-3456-7890";

const waNumber = rawWaNumber || WA_FALLBACK;

// TODO: set NEXT_PUBLIC_SITE_EMAIL to the real mailbox before launch.
export const SITE_EMAIL =
  (process.env.NEXT_PUBLIC_SITE_EMAIL ?? "").trim() ||
  "insidecodeid@gmail.com";

// TODO: point NEXT_PUBLIC_SITE_URL at the real domain once insidecode.id is live.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://insidecode-pi.vercel.app"
).replace(/\/+$/, "");

export const SITE = {
  name: "Inside Code",
  domain: new URL(SITE_URL).host,
  url: SITE_URL,
  email: SITE_EMAIL,
  whatsappNumber: waNumber,
  whatsappDisplay: rawWaNumber ? rawWaNumber : WA_FALLBACK_DISPLAY,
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
