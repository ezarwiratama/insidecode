import "dotenv/config";

const parseOrigins = (value: string) =>
  value
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

export const env = {
  nodeEnv: process.env.NODE_ENV ?? "development",
  port: Number(process.env.PORT ?? 5000),
  clientOrigins: parseOrigins(
    process.env.CLIENT_URL ?? "http://localhost:3000",
  ),
  whatsappNumber: (process.env.WHATSAPP_NUMBER ?? "6281234567890").replace(
    /\D/g,
    "",
  ),
  databaseConfigured: Boolean(
    process.env.DATABASE_URL && process.env.DIRECT_URL,
  ),
};
