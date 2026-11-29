-- Phase C initial migration.
-- Creates the full schema including Inquiry tracking fields, project results,
-- and the FAQ table. Safe to apply to a fresh database.
-- If your database was previously created with `prisma db push`, baseline it
-- first with `prisma migrate resolve --applied 20261128000000_init_phase_c`.

-- CreateEnum
CREATE TYPE "ProjectCategory" AS ENUM ('UMKM_WEB', 'CUSTOM_SYSTEM', 'IOT_DASHBOARD');

-- CreateTable
CREATE TABLE "projects" (
    "id" UUID NOT NULL,
    "title" TEXT NOT NULL,
    "slug" TEXT NOT NULL,
    "category" "ProjectCategory" NOT NULL,
    "clientType" TEXT NOT NULL,
    "summary" TEXT NOT NULL,
    "problem" TEXT NOT NULL,
    "solution" TEXT NOT NULL,
    "result" TEXT,
    "techStack" TEXT[],
    "liveDemoUrl" TEXT NOT NULL,
    "featured" BOOLEAN NOT NULL DEFAULT true,
    "displayOrder" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "projects_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "service_packages" (
    "id" UUID NOT NULL,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "targetMarket" TEXT NOT NULL,
    "startingPrice" TEXT NOT NULL,
    "deliveryTime" TEXT NOT NULL,
    "features" TEXT[],
    "isHighlighted" BOOLEAN NOT NULL DEFAULT false,
    "displayOrder" INTEGER NOT NULL,

    CONSTRAINT "service_packages_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "inquiries" (
    "id" UUID NOT NULL,
    "clientName" TEXT NOT NULL,
    "businessName" TEXT NOT NULL,
    "whatsapp" TEXT NOT NULL,
    "serviceCategory" TEXT NOT NULL,
    "budgetRange" TEXT NOT NULL,
    "projectBrief" TEXT NOT NULL,
    "packageCode" TEXT,
    "source" TEXT,
    "estimatedBudget" TEXT,
    "status" TEXT NOT NULL DEFAULT 'NEW',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "inquiries_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "faqs" (
    "id" UUID NOT NULL,
    "category" TEXT NOT NULL,
    "question" TEXT NOT NULL,
    "answer" TEXT NOT NULL,
    "displayOrder" INTEGER NOT NULL,

    CONSTRAINT "faqs_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "projects_slug_key" ON "projects"("slug");

-- CreateIndex
CREATE INDEX "projects_category_displayOrder_idx" ON "projects"("category", "displayOrder");

-- CreateIndex
CREATE INDEX "projects_featured_displayOrder_idx" ON "projects"("featured", "displayOrder");

-- CreateIndex
CREATE INDEX "service_packages_displayOrder_idx" ON "service_packages"("displayOrder");

-- CreateIndex
CREATE INDEX "inquiries_status_createdAt_idx" ON "inquiries"("status", "createdAt");

-- CreateIndex
CREATE INDEX "inquiries_source_createdAt_idx" ON "inquiries"("source", "createdAt");

-- CreateIndex
CREATE INDEX "faqs_category_displayOrder_idx" ON "faqs"("category", "displayOrder");
