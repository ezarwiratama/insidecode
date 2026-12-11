import type { Project, ProjectCategory, ServicePackage } from "./types";
import { SERVICES } from "./services";

/**
 * Which package code a project detail page should suggest in the funnel.
 * Kept explicit so a new project never silently maps to the wrong package.
 */
export const PROJECT_PACKAGE_CODE: Record<ProjectCategory, string> = {
  UMKM_WEB: "01",
  CUSTOM_SYSTEM: "03",
  IOT_DASHBOARD: "03",
};

/**
 * Maps a package code to one of the three service labels used in the
 * inquiry form. Package 03 covers both custom systems and IoT; the form
 * defaults to the system label and lets the client adjust it.
 */
export function serviceLabelForPackageCode(code: string | undefined): string {
  if (code === "03") {
    return SERVICES["sistem-dashboard"].label;
  }
  return SERVICES.website.label;
}

export function findPackageByCode(
  packages: ServicePackage[],
  code: string | undefined,
): ServicePackage | undefined {
  if (!code) return undefined;
  return packages.find((service) => service.code === code);
}

export function buildStartHref(
  project: Pick<Project, "slug" | "category">,
): string {
  const code = PROJECT_PACKAGE_CODE[project.category];
  return `/start?package=${code}&ref=${project.slug}`;
}
