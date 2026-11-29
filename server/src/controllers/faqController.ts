import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { withTimeout } from "../lib/withTimeout";
import { env } from "../config/env";

const categorySchema = z
  .string()
  .trim()
  .min(1)
  .max(60)
  .optional();

export async function getFaqs(
  req: Request,
  res: Response,
): Promise<void> {
  const parsedCategory = categorySchema.safeParse(req.query.category);

  if (!parsedCategory.success) {
    res.status(400).json({
      status: "error",
      message: "Kategori FAQ tidak valid.",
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

  const category = parsedCategory.data;

  const faqs = await withTimeout(
    prisma.faq.findMany({
      where: category
        ? { category: { equals: category, mode: "insensitive" } }
        : undefined,
      orderBy: [{ displayOrder: "asc" }, { question: "asc" }],
    }),
  );

  res.status(200).json({
    status: "success",
    data: faqs,
    meta: {
      count: faqs.length,
      category: category ?? "ALL",
    },
  });
}
