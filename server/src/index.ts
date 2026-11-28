import cors from "cors";
import express from "express";
import { env } from "./config/env";
import { apiRouter } from "./routes";
import {
  errorHandler,
  notFoundHandler,
} from "./middleware/error";
import { requestLogger } from "./middleware/requestLogger";
import { prisma } from "./lib/prisma";

const app = express();

const vercelOrigins = [
  process.env.VERCEL_URL,
  process.env.VERCEL_BRANCH_URL,
  process.env.VERCEL_PROJECT_PRODUCTION_URL,
]
  .filter((host): host is string => Boolean(host))
  .map((host) => `https://${host}`);

const allowedOrigins = new Set([
  ...env.clientOrigins,
  ...vercelOrigins,
  "http://localhost:3000",
  "http://127.0.0.1:3000",
]);

app.disable("x-powered-by");

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.has(origin)) {
        callback(null, true);
        return;
      }

      // Keep local preview ports frictionless during development.
      if (
        env.nodeEnv !== "production" &&
        /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
      ) {
        callback(null, true);
        return;
      }

      callback(new Error("Origin tidak diizinkan oleh CORS."));
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type"],
    maxAge: 86400,
  }),
);

app.use(express.json({ limit: "1mb" }));
app.use(requestLogger);

app.get("/", (_req, res) => {
  res.status(200).json({
    name: "Inside Code API",
    version: "1.0.0",
    endpoints: {
      health: "GET /api/health",
      projects: "GET /api/projects?category=UMKM_WEB",
      services: "GET /api/services",
      inquiries: "POST /api/inquiries",
    },
  });
});

app.use("/api", apiRouter);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;

const server = app.listen(env.port, () => {
  console.log(
    `\n  inside code. API running at http://localhost:${env.port}\n  CORS origin: ${env.clientOrigins.join(", ")}\n`,
  );
});

if (!env.databaseConfigured) {
  console.warn(
    "[inside-code-api] DATABASE_URL / DIRECT_URL belum diatur. Endpoint database akan mengembalikan error sampai .env dikonfigurasi.",
  );
}

async function shutdown(signal: string) {
  console.log(`\n${signal} received. Closing server...`);
  server.close(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));
