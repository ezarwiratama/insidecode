import type { MetadataRoute } from "next";
import { getProjects } from "@/lib/api";
import { SITE } from "@/lib/site";

export const dynamic = "force-dynamic";

const routes: {
  path: string;
  priority: number;
  changeFrequency: "weekly" | "monthly" | "yearly";
}[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/portofolio", priority: 0.9, changeFrequency: "monthly" },
  { path: "/layanan", priority: 0.9, changeFrequency: "monthly" },
  { path: "/layanan/website", priority: 0.9, changeFrequency: "monthly" },
  {
    path: "/layanan/sistem-dashboard",
    priority: 0.9,
    changeFrequency: "monthly",
  },
  { path: "/layanan/iot", priority: 0.9, changeFrequency: "monthly" },
  { path: "/paket", priority: 0.85, changeFrequency: "monthly" },
  { path: "/kenapa-website", priority: 0.8, changeFrequency: "monthly" },
  { path: "/cara-pesan", priority: 0.8, changeFrequency: "monthly" },
  { path: "/kalkulator", priority: 0.85, changeFrequency: "monthly" },
  { path: "/pilih-paket", priority: 0.8, changeFrequency: "monthly" },
  { path: "/audit", priority: 0.8, changeFrequency: "monthly" },
  { path: "/faq", priority: 0.8, changeFrequency: "monthly" },
  { path: "/jurnal", priority: 0.7, changeFrequency: "weekly" },
  { path: "/tentang", priority: 0.7, changeFrequency: "yearly" },
  { path: "/start", priority: 0.7, changeFrequency: "yearly" },
  {
    path: "/syarat-ketentuan",
    priority: 0.3,
    changeFrequency: "yearly",
  },
  {
    path: "/kebijakan-privasi",
    priority: 0.3,
    changeFrequency: "yearly",
  },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const lastModified = new Date();
  const projects = await getProjects();

  const routeEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${SITE.url}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const projectEntries: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE.url}/portofolio/${project.slug}`,
    lastModified: new Date(project.createdAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...routeEntries, ...projectEntries];
}
