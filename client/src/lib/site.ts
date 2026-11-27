export const SITE = {
  name: "Inside Code",
  domain: "insidecode.id",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://insidecode.id",
  email: "hello@insidecode.id",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "6281234567890",
  whatsappDisplay: "+62 812-3456-7890",
  location: "Semarang, Indonesia",
  github: "https://github.com/insidecode-id",
  instagram: "https://instagram.com/insidecode.id",
} as const;

export function getWhatsAppLink(message?: string): string {
  const base = `https://wa.me/${SITE.whatsappNumber.replace(/\D/g, "")}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export const PUBLIC_API_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000"
).replace(/\/+$/, "");
