import type { Metadata } from "next";
import { SegmentLanding } from "@/components/pages/SegmentLanding";
import { getServices } from "@/lib/api";
import { findPackageByCode } from "@/lib/packages";
import { getSegment } from "@/lib/segments";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

const config = getSegment("website-company-profile");

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  alternates: { canonical: `/${config.slug}` },
  openGraph: {
    title: `${config.metaTitle} — Inside Code`,
    description: config.metaDescription,
    url: `${SITE.url}/${config.slug}`,
  },
};

export default async function WebsiteCompanyProfilePage() {
  const packages = await getServices();
  const servicePackage = findPackageByCode(packages, config.packageCode);

  return (
    <SegmentLanding config={config} servicePackage={servicePackage} />
  );
}
