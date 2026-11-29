import type { Request, Response } from "express";
import { z } from "zod";
import { prisma } from "../lib/prisma";
import { withTimeout } from "../lib/withTimeout";
import { env } from "../config/env";

const inquirySchema = z.object({
  clientName: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(100, "Nama terlalu panjang."),
  businessName: z
    .string()
    .trim()
    .min(2, "Nama usaha minimal 2 karakter.")
    .max(140, "Nama usaha terlalu panjang."),
  whatsapp: z
    .string()
    .trim()
    .min(9, "Nomor WhatsApp belum lengkap.")
    .max(24, "Nomor WhatsApp terlalu panjang.")
    .regex(
      /^\+?[0-9\s\-()]+$/,
      "Gunakan angka, spasi, tanda hubung, atau awalan +.",
    ),
  serviceCategory: z
    .string()
    .trim()
    .min(2, "Pilih layanan yang dibutuhkan.")
    .max(100),
  budgetRange: z
    .string()
    .trim()
    .min(2, "Pilih estimasi budget.")
    .max(100),
  projectBrief: z
    .string()
    .trim()
    .min(20, "Ceritakan kebutuhanmu minimal 20 karakter.")
    .max(2000, "Brief maksimal 2.000 karakter."),
  packageCode: z.string().trim().max(20).optional(),
  source: z.string().trim().max(60).optional(),
  estimatedBudget: z.string().trim().max(120).optional(),
});

function buildWhatsAppMessage(payload: {
  clientName: string;
  businessName: string;
  whatsapp: string;
  serviceCategory: string;
  budgetRange: string;
  projectBrief: string;
  packageCode?: string;
  source?: string;
  estimatedBudget?: string;
}): string {
  const details = [
    `Nama: ${payload.clientName}`,
    `Usaha / instansi: ${payload.businessName}`,
    `WhatsApp: ${payload.whatsapp}`,
    `Layanan: ${payload.serviceCategory}`,
    `Estimasi budget: ${payload.budgetRange}`,
  ];

  if (payload.packageCode) {
    details.push(`Paket: ${payload.packageCode}`);
  }

  if (payload.estimatedBudget) {
    details.push(`Estimasi kalkulator: ${payload.estimatedBudget}`);
  }

  if (payload.source) {
    details.push(`Sumber: ${payload.source}`);
  }

  return [
    "Halo Inside Code! Saya baru mengirim brief melalui website.",
    "",
    ...details,
    "",
    "Kebutuhan saya:",
    payload.projectBrief,
    "",
    "Mohon dibantu untuk langkah berikutnya. Terima kasih.",
  ].join("\n");
}

export async function createInquiry(
  req: Request,
  res: Response,
): Promise<void> {
  const payload = inquirySchema.parse(req.body);

  if (!env.databaseConfigured) {
    res.status(503).json({
      status: "error",
      message:
        "Database belum dikonfigurasi. Isi DATABASE_URL dan DIRECT_URL di server/.env.",
    });
    return;
  }

  const inquiry = await withTimeout(
    prisma.inquiry.create({
      data: {
        clientName: payload.clientName,
        businessName: payload.businessName,
        whatsapp: payload.whatsapp,
        serviceCategory: payload.serviceCategory,
        budgetRange: payload.budgetRange,
        projectBrief: payload.projectBrief,
        packageCode: payload.packageCode,
        source: payload.source,
        estimatedBudget: payload.estimatedBudget,
        status: "NEW",
      },
    }),
  );

  const whatsappMessage = buildWhatsAppMessage(payload);
  const whatsappHandoffUrl = `https://wa.me/${env.whatsappNumber}?text=${encodeURIComponent(
    whatsappMessage,
  )}`;

  res.status(201).json({
    status: "success",
    message:
      "Brief kamu sudah masuk. Lanjutkan ke WhatsApp agar kami bisa membalas lebih cepat.",
    data: inquiry,
    whatsappMessage,
    whatsappHandoffUrl,
  });
}
