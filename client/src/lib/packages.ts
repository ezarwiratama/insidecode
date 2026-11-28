import type { Project, ProjectCategory, ServicePackage } from "./types";

/**
 * Which package code a project detail page should suggest in the funnel.
 * Kept explicit so a new project never silently maps to the wrong package.
 */
export const PROJECT_PACKAGE_CODE: Record<ProjectCategory, string> = {
  UMKM_WEB: "01",
  CUSTOM_SYSTEM: "03",
  IOT_DASHBOARD: "03",
};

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
