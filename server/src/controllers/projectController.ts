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

const projectStatusSchema = z.enum(["KONSEP", "KRU", "KLIEN"]);

const slugSchema = z.string().trim().min(1).max(160);

export async function getProjects(
  req: Request,
  res: Response,
): Promise<void> {
  const parsedCategory = projectCategorySchema.optional().safeParse(
    req.query.category,
  );

  const parsedStatus = projectStatusSchema.optional().safeParse(
    req.query.status,
  );

  if (!parsedCategory.success) {
    res.status(400).json({
      status: "error",
      message:
        "Kategori tidak valid. Gunakan UMKM_WEB, CUSTOM_SYSTEM, atau IOT_DASHBOARD.",
    });
    return;
  }

  if (!parsedStatus.success) {
    res.status(400).json({
      status: "error",
      message: "Status tidak valid. Gunakan KONSEP, KRU, atau KLIEN.",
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
        ...(parsedStatus.data ? { status: parsedStatus.data } : {}),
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
      status: parsedStatus.data ?? "ALL",
    },
  });
}

export async function getProjectBySlug(
  req: Request,
  res: Response,
): Promise<void> {
  const parsedSlug = slugSchema.safeParse(req.params.slug);

  if (!parsedSlug.success) {
    res.status(400).json({
      status: "error",
      message: "Slug proyek tidak valid.",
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

  const project = await withTimeout(
    prisma.project.findUnique({
      where: { slug: parsedSlug.data },
    }),
  );

  if (!project) {
    res.status(404).json({
      status: "error",
      message: "Proyek tidak ditemukan.",
    });
    return;
  }

  res.status(200).json({
    status: "success",
    data: project,
  });
}
