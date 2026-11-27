import type { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import { withTimeout } from "../lib/withTimeout";
import { env } from "../config/env";

export async function getServices(
  _req: Request,
  res: Response,
): Promise<void> {
  if (!env.databaseConfigured) {
    res.status(503).json({
      status: "error",
      message:
        "Database belum dikonfigurasi. Isi DATABASE_URL dan DIRECT_URL di server/.env.",
    });
    return;
  }

  const services = await withTimeout(
    prisma.servicePackage.findMany({
      orderBy: [{ displayOrder: "asc" }, { code: "asc" }],
    }),
  );

  res.status(200).json({
    status: "success",
    data: services,
    meta: { count: services.length },
  });
}
