import type { Metadata } from "next";
import { SegmentLanding } from "@/components/pages/SegmentLanding";
import { getServices } from "@/lib/api";
import { findPackageByCode } from "@/lib/packages";
import { getService } from "@/lib/services";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

const config = getService("sistem-dashboard");

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: `/layanan/${config.slug}` },
  openGraph: {
    title: `${config.metaTitle} — Inside Code`,
    description: config.metaDescription,
    url: `${SITE.url}/layanan/${config.slug}`,
  },
};

export default async function SistemDashboardPage() {
  const packages = await getServices();
  const servicePackage = findPackageByCode(packages, config.packageCode);

  return (
    <SegmentLanding config={config} servicePackage={servicePackage} />
  );
}
