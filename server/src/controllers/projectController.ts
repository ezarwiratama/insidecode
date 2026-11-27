import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { withTimeout } from "../lib/withTimeout";
import { env } from "../config/env";

const projectCategorySchema = z.enum([
  "UMKM_WEB",
  "CUSTOM_SYSTEM",
  "IOT_DASHBOARD",
]);

export async function getProjects(
  req: Request,
  res: Response,
): Promise<void> {
  const parsedCategory = projectCategorySchema.optional().safeParse(
    req.query.category,
  );

  if (!parsedCategory.success) {
    res.status(400).json({
      status: "error",
      message:
        "Kategori tidak valid. Gunakan UMKM_WEB, CUSTOM_SYSTEM, atau IOT_DASHBOARD.",
    });
    return;
  }

  if (!env.databaseConfigured) {
    res.status(503).json({
      status: "error",
      message:
        "Database belum dikonfigurasi. Isi DATABASE_URL dan DIRECT_URL di server/.env.",
    });
    return;
  }

  const projects = await withTimeout(
    prisma.project.findMany({
      where: {
        featured: true,
        ...(parsedCategory.data
          ? { category: parsedCategory.data }
          : {}),
      },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    }),
  );

  res.status(200).json({
    status: "success",
    data: projects,
    meta: {
      count: projects.length,
      category: parsedCategory.data ?? "ALL",
    },
  });
}
