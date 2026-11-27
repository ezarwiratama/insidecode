import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { withTimeout } from "../lib/withTimeout";
import { env } from "../config/env";

export async function getHealth(
  _req: Request,
  res: Response,
): Promise<void> {
  const checkedAt = new Date().toISOString();

  if (!env.databaseConfigured) {
    res.status(503).json({
      status: "degraded",
      service: "inside-code-api",
      database: "not_configured",
      environment: env.nodeEnv,
      checkedAt,
      hint: "Isi DATABASE_URL dan DIRECT_URL pada server/.env.",
    });
    return;
  }

  try {
    await withTimeout(prisma.$queryRaw`SELECT 1`, 3_000);

    res.status(200).json({
      status: "ok",
      service: "inside-code-api",
      database: "connected",
      environment: env.nodeEnv,
      checkedAt,
    });
  } catch (error) {
    console.error("[health] database check failed:", error);

    res.status(503).json({
      status: "degraded",
      service: "inside-code-api",
      database: "disconnected",
      environment: env.nodeEnv,
      checkedAt,
      hint: "Periksa DATABASE_URL dan DIRECT_URL pada konfigurasi Supabase.",
    });
  }
}
